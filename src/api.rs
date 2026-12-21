use crate::{
    Result,
    host::*,
    lnbits::extension::{host as wit, utils_currencies as fiat, utils_lightning as lightning},
    model::*,
};
use serde::de::DeserializeOwned;
use serde_json::{Value, json};

pub fn options(_: Value) -> Result {
    Ok(json!({"wallets":wallets(),"currencies":fiat::list_currencies().currencies}))
}

pub fn links(v: Value) -> Result {
    let filter = match v["wallet"].as_str() {
        Some(w) => json!({"wallet":w}),
        None => json!({}),
    };
    let (rows, total) = page::<Link>(
        "links",
        filter,
        number(&v, "offset", 0)?,
        number(&v, "limit", 10)?.clamp(1, 100),
    )?;
    let stamp = now();
    let data = rows
        .iter()
        .map(|l| l.summary(stamp))
        .collect::<Result<Vec<_>>>()?;
    Ok(json!({"data":data,"total":total}))
}

pub fn create(v: Value) -> Result {
    save(v, false)
}
pub fn update(v: Value) -> Result {
    save(v, true)
}
pub fn get_link(v: Value) -> Result {
    link(&v, None)?.summary(now())
}
pub fn delete_link(v: Value) -> Result {
    let l = link(&v, None)?;
    if l.pending.is_some() {
        return Err("Reconcile pending withdrawal first");
    }
    crate::host::remove("links", &l.id)?;
    Ok(json!({"success":true}))
}
pub fn vouchers(v: Value) -> Result {
    let l = link(&v, None)?;
    l.active(now())?;
    let mut result =
        json!({"vouchers":l.slots.iter().map(|s|l.code(*s)).collect::<Result<Vec<_>>>()?});
    if v["artwork"] == "1" {
        result["artwork"] = json!(match l.terms.custom_url.as_deref() {
            None | Some(DEFAULT_VOUCHER) =>
                "/ext-assets/withdrawlinks/assets/default_voucher.png".to_owned(),
            Some(url) => {
                let image = wit::http_request(&wit::HttpRequestOptions {
                    method: "GET".into(),
                    url: url.into(),
                    headers: vec![],
                    body: None,
                    response_encoding: Some("base64".into()),
                });
                artwork(image.status_code, &image.body)?
            }
        });
    }
    Ok(result)
}
pub fn download_vouchers(v: Value) -> Result {
    let l = link(&v, None)?;
    l.active(now())?;
    let mut body = String::from("LNURL");
    for slot in &l.slots {
        // code() always emits uppercase Bech32. No free-form user data enters the CSV.
        body.push_str("\r\n");
        body.push_str(field(&l.code(*slot)?, "lnurl")?);
    }
    Ok(
        json!({"status":200,"download":{"filename":"withdraw-links.csv",
        "content_type":"text/csv","encoding":"utf-8"},"body":body}),
    )
}
pub fn display(v: Value) -> Result {
    let l = link(&v, None)?;
    if field(&v, "key")? != l.share() {
        return Err("Invalid share link");
    }
    match l.active(now()) {
        Ok(()) => l.code(l.slots[0]),
        Err(message) => Ok(json!({"message":message})),
    }
}
pub fn status(v: Value) -> Result {
    let l = link(&v, None)?;
    let (rows, total) = page::<Attempt>(
        "attempts",
        json!({"link":l.id}),
        number(&v, "offset", 0)?,
        50,
    )?;
    let data: Vec<_> = rows
        .iter()
        .map(|a| json!({"state":a.state,"amount_msat":a.amount,"webhook":a.webhook}))
        .collect();
    Ok(json!({"data":data,"total":total}))
}
pub fn offer(v: Value) -> Result {
    let l = link(&v, None)?;
    let ticket = field(&v, "ticket")?;
    l.slot(ticket, now())?;
    let (min, max) = limits(&l)?;
    Ok(
        json!({"tag":"withdrawRequest","callback":format!("{}/api/v1/ext/withdrawlinks/callback/{}/{}",l.terms.origin,l.id,ticket),
 "k1":l.challenge(ticket),"defaultDescription":l.terms.title,"minWithdrawable":min,"maxWithdrawable":max}),
    )
}
pub fn redeem(v: Value) -> Result {
    let ticket = field(&v, "ticket")?;
    let k1 = field(&v, "k1")?;
    let snapshot = link(&v, None)?;
    let slot = snapshot.slot(ticket, now())?;
    if k1 != snapshot.challenge(ticket) {
        return Err("Invalid challenge");
    }
    let pr = field(&v, "pr")?;
    let bolt = lightning::Bolt { bolt11: pr.into() };
    if pr.len() > 8192 || !lightning::validate_invoice(&bolt).valid {
        return Err("Invalid Lightning invoice");
    }
    let inv = lightning::decode_invoice(&bolt);
    if inv.expires_at.unwrap_or_default() <= now() {
        return Err("Expired invoice");
    }
    // A wallet may already contain the supplied hash. Bind any later history
    // lookup to this exact submission, not merely to a caller-supplied invoice.
    let reference = wit::random_id(&wit::RandomIdRequest {
        prefix: "wl".into(),
    })
    .id;
    let memo = format!("{} [{reference}]", snapshot.terms.title);
    let mut a = Attempt {
        link: snapshot.id.clone(),
        hash: inv.payment_hash.ok_or("Missing payment hash")?,
        invoice: pr.into(),
        slot,
        amount: inv.amount_msat.ok_or("Missing amount")?,
        state: "reserved".into(),
        checking: None,
        payout_memo: Some(memo.clone()),
        started: now(),
        webhook: None,
    };
    let bounds = limits(&snapshot)?;
    transaction(|tx| {
        let mut l = link(&v, Some(tx))?;
        if l.revision != snapshot.revision
            || wit::storage_get(&wit::StorageGetRequest {
                table: "attempts".into(),
                id: a.hash.clone(),
                tx_id: Some(tx.into()),
            })
            .data_json
            .is_some()
        {
            return Err("Already attempted or changed");
        }
        l.reserve(ticket, k1, &a, bounds, now())?;
        put_link(&l, tx)?;
        put_attempt(&a, Some(tx))
    })?;
    // No payment is submitted until both the link and invoice reservation have committed.
    let result = wit::pay_invoice(&wit::PayInvoiceRequest {
        wallet_id: snapshot.terms.wallet,
        payment_request: pr.into(),
        max_sat: Some(bounds.1 / 1000),
        description: memo,
        extra: vec![("withdrawal_link_id".into(), a.link.clone())],
    });
    if grant_denied(&result) {
        // Keep this invoice hash burned but release its slot for a new invoice.
        return finish(a, false, false, Some("failed"));
    }
    if !result.ok
        || result.error.is_some()
        || result.payment_hash.as_ref() != Some(&a.hash)
        || result.amount_msat != a.amount
        || result.checking_id.as_deref().is_none_or(str::is_empty)
    {
        return Err("Unconfirmed payment. The voucher is reserved for review");
    }
    a.checking = result.checking_id;
    a.state = "pending".into();
    put_attempt(&a, None)?;
    finish(a, result.success, result.pending, result.status.as_deref())
}
pub fn check(v: Value) -> Result {
    let l = link(&v, None)?;
    let hash = l.pending.as_deref().ok_or("No pending attempt")?;
    let row: Value = get("attempts", hash)?;
    refresh(&l, decode(&row)?)
}
// Rotate the checked page each minute. A permanently ambiguous reservation
// must not prevent later attempts on unrelated links from being reconciled.
fn batch(state: &str, limit: u32) -> Result<Vec<Attempt>> {
    let filters = json!({"state":state});
    let (first, total) = page::<Attempt>("attempts", filters.clone(), 0, limit)?;
    if total <= u64::from(limit) {
        return Ok(first);
    }
    let index = (now() / 60) % total.div_ceil(u64::from(limit));
    if index == 0 {
        return Ok(first);
    }
    let offset = u32::try_from(index * u64::from(limit)).map_err(|_| "Too many payouts")?;
    Ok(page::<Attempt>("attempts", filters, offset, limit)?.0)
}

pub fn reconcile(_: Value) -> Result {
    // Respect the default 20 wallet calls. A lost reply can require four
    // history pages on each side of a refresh, in addition to eight known IDs.
    let mut attempts = batch("pending", 8)?;
    attempts.extend(batch("reserved", 1)?);
    // A host error (e.g. a deleted wallet) can trap the whole invocation.
    let count = attempts.len();
    if count > 1 {
        attempts.rotate_left((now() / 60) as usize % count);
    }
    for a in attempts {
        let l = link(&json!({"id":a.link}), None)?;
        let _ = refresh(&l, a);
    }
    Ok(json!({"ok":true}))
}

fn refresh(l: &Link, a: Attempt) -> Result {
    if l.pending.as_ref() != Some(&a.hash) || l.id != a.link {
        return Err("Unrelated attempt");
    }
    if let Some(check) = &a.checking {
        let p = wit::refresh_payment(&wit::RefreshPaymentRequest {
            wallet_id: l.terms.wallet.clone(),
            checking_id: check.clone(),
        });
        if &p.checking_id != check || p.payment_hash != a.hash || p.amount_msat != a.amount {
            return Err("Payment identity mismatch");
        }
        return finish(a, p.success, p.pending, Some(&p.status));
    }
    recover_by_hash(l, a)
}

// Only a matching tagged outgoing payment proves dispatch. Refresh returns
// an unsigned amount and may find an incoming invoice with the same hash.
fn history(l: &Link, a: &Attempt) -> Result<String> {
    let memo = a
        .payout_memo
        .as_deref()
        .ok_or("Missing payout reference. Manual review required")?;
    let mut cursor = None;
    for _ in 0..4 {
        let page = wit::list_payments(&wit::HistoryRequest {
            wallet_id: l.terms.wallet.clone(),
            direction: "outgoing".into(),
            from: a.started,
            tag: "withdrawlinks".into(),
            limit: 100,
            cursor,
        });
        if let Some(row) = page
            .items
            .iter()
            .find(|row| matches_payout(row, &a.hash, a.amount, memo))
        {
            return Ok(row.status.clone());
        }
        cursor = page.next_cursor;
        if cursor.is_none() {
            break;
        }
    }
    Err("No matching outgoing payment. Manual review required")
}

fn matches_payout(row: &wit::HistoryItem, hash: &str, amount: u64, memo: &str) -> bool {
    row.payment_hash == hash
        && row.amount_msat < 0
        && row.amount_msat.unsigned_abs() == amount
        && row.tag.as_deref() == Some("withdrawlinks")
        && row.memo.as_deref() == Some(memo)
}

fn recover_by_hash(l: &Link, mut a: Attempt) -> Result {
    let state = history(l, &a)?;
    let p = wit::refresh_payment(&wit::RefreshPaymentRequest {
        wallet_id: l.terms.wallet.clone(),
        checking_id: a.hash.clone(),
    });
    let settled = if state == "pending" && !p.pending {
        history(l, &a)?
    } else {
        state
    };
    if p.checking_id.is_empty()
        || p.payment_hash != a.hash
        || p.amount_msat != a.amount
        || p.status != settled
    {
        return Err("Payment identity mismatch");
    }
    // Never adopt the lookup's checking ID for a subsequent blind retry.
    if !p.pending {
        a.checking = Some(p.checking_id);
    }
    finish(a, p.success, p.pending, Some(&settled))
}

fn finish(mut a: Attempt, success: bool, pending: bool, status: Option<&str>) -> Result {
    a.state = match (success, pending, status) {
        (true, false, Some("success")) => "paid",
        (false, false, Some("failed")) => "failed",
        _ => return Err("Withdrawal pending reconciliation"),
    }
    .into();
    let l = transaction(|tx| {
        let mut l = link(&json!({"id":a.link}), Some(tx))?;
        l.finish(&a, now())?;
        if a.state == "paid" && l.terms.webhook_url.is_some() {
            a.webhook = Some("unconfirmed".into());
        }
        put_link(&l, tx)?;
        put_attempt(&a, Some(tx))?;
        Ok(l)
    })?;
    if a.state != "paid" {
        return Err("Payment failed");
    }
    if let Some(url) = &l.terms.webhook_url {
        let mut headers: Vec<_> = l.terms.headers()?.into_iter().collect();
        headers.push(("Content-Type".into(), "application/json".into()));
        let body = json!({"payment_hash":a.hash,"payment_request":a.invoice,"lnurlw":l.id,"body":l.terms.body()?});
        let response = wit::http_request(&wit::HttpRequestOptions {
            method: "POST".into(),
            url: url.clone(),
            headers,
            body: Some(body.to_string()),
            response_encoding: None,
        });
        a.webhook = Some(
            if (200..300).contains(&response.status_code) {
                "delivered"
            } else {
                "failed"
            }
            .into(),
        );
        put_attempt(&a, None)?;
    }
    Ok(json!({"status":"OK"}))
}
fn limits(l: &Link) -> Result<(u64, u64)> {
    let rate = match &l.terms.currency {
        Some(c) => {
            fiat::rate(&fiat::Currency {
                currency: c.clone(),
            })
            .rate
        }
        None => 1.0,
    };
    l.terms.limits(rate)
}
fn save(v: Value, edit: bool) -> Result {
    let mut terms: Terms =
        serde_json::from_value(v.clone()).map_err(|_| "Invalid withdrawal settings")?;
    if terms
        .currency
        .as_deref()
        .is_some_and(|s| s.eq_ignore_ascii_case("sat") || s.is_empty())
    {
        terms.currency = None;
    }
    let mut l = if edit {
        let l = link(&v, None)?;
        if v["revision"] != l.revision {
            return Err("Refresh this link before saving");
        }
        if v["keep_webhook"] == true {
            if terms.webhook_url.is_some()
                || terms.webhook_headers.is_some()
                || terms.webhook_body.is_some()
            {
                return Err("Supply all webhook settings when replacing a webhook");
            }
            terms.webhook_url = l.terms.webhook_url.clone();
            terms.webhook_headers = l.terms.webhook_headers.clone();
            terms.webhook_body = l.terms.webhook_body.clone();
        }
        if v["keep_custom"] == true {
            terms.custom_url = l.terms.custom_url.clone();
        }
        l
    } else {
        Link {
            id: wit::random_id(&wit::RandomIdRequest { prefix: "w".into() }).id,
            secret: lightning::random_secret_and_hash(lightning::RandomSecretAndHashRequest {
                length: 32,
            })
            .secret,
            created: now(),
            terms: terms.clone(),
            issued: 0,
            slots: vec![],
            used: 0,
            last: 0,
            pending: None,
            revision: 0,
        }
    };
    terms.validate(&wallets(), &fiat::list_currencies().currencies)?;
    l.resize(terms)?;
    ensure_job()?;
    transaction(|tx| {
        if edit && link(&v, Some(tx))?.revision + 1 != l.revision {
            return Err("Link has changed");
        }
        put_link(&l, tx)
    })?;
    l.summary(now())
}
fn link(v: &Value, tx: Option<&str>) -> Result<Link> {
    let row: Value = get_in("links", field(v, "id")?, tx)?;
    decode(&row)
}
fn put_link(l: &Link, tx: &str) -> Result<()> {
    set_in(
        "links",
        &json!({"id":l.id,"wallet":l.terms.wallet,"created":l.created,"data":serde_json::to_string(l).map_err(|_|"Invalid link")?}),
        Some(tx),
    )
}
fn put_attempt(a: &Attempt, tx: Option<&str>) -> Result<()> {
    set_in(
        "attempts",
        &json!({"id":a.hash,"link":a.link,"state":a.state,"data":serde_json::to_string(a).map_err(|_|"Invalid attempt")?}),
        tx,
    )
}
fn decode<T: DeserializeOwned>(v: &Value) -> Result<T> {
    serde_json::from_str(field(v, "data")?).map_err(|_| "Corrupt saved data")
}
fn page<T: DeserializeOwned>(
    table: &str,
    filters: Value,
    offset: u32,
    limit: u32,
) -> Result<(Vec<T>, u64)> {
    let p = wit::storage_get_paginated(&wit::StoragePaginatedRequest {
        tx_id: None,
        table: table.into(),
        filters_json: filters.to_string(),
        search: String::new(),
        search_fields: vec![],
        sort_by: if table == "links" { "created" } else { "id" }.into(),
        descending: true,
        limit,
        offset,
    });
    let rows: Vec<Value> = serde_json::from_str(&p.rows_json).map_err(|_| "Invalid page")?;
    Ok((rows.iter().map(decode).collect::<Result<_>>()?, p.total))
}
fn field<'a>(v: &'a Value, key: &str) -> Result<&'a str> {
    v[key]
        .as_str()
        .filter(|s| !s.is_empty())
        .ok_or("Missing field")
}
fn number(v: &Value, key: &str, default: u32) -> Result<u32> {
    match v.get(key) {
        None => Ok(default),
        Some(n) => n
            .as_str()
            .unwrap_or(&n.to_string())
            .parse()
            .map_err(|_| "Invalid pagination"),
    }
}

fn artwork(status: u16, data: &str) -> Result<String> {
    if status != 200 || data.len() > 400_000 {
        return Err("Use a smaller approved voucher design");
    }
    let kind = if data.starts_with("iVBORw0KGgo") {
        "png"
    } else if data.starts_with("/9j/") {
        "jpeg"
    } else {
        return Err("Voucher designs require PNG or JPEG artwork");
    };
    Ok(format!("data:image/{kind};base64,{data}"))
}

#[test]
fn accepts_only_bounded_raster_artwork() {
    assert!(artwork(200, "iVBORw0KGgo=").is_ok());
    assert!(artwork(200, "/9j/").is_ok());
    assert!(artwork(500, "/9j/").is_err());
    assert!(artwork(200, "PHN2Zz4=").is_err());
    assert!(artwork(200, &"/9j/".repeat(100001)).is_err());
}

// Only explicit pre-dispatch authorization errors are safe to retry. Unknown
// errors and responses with any evidence of submission remain reserved.
fn grant_denied(p: &wit::PayResponse) -> bool {
    !p.ok
        && !p.pending
        && !p.success
        && p.payment_hash.is_none()
        && p.checking_id.is_none()
        && p.payment_request.is_none()
        && p.status.is_none()
        && p.amount_msat == 0
        && p.fee_msat == 0
        && matches!(
            p.error.as_deref(),
            Some(
                "Extension 'withdrawlinks' is missing permission 'wallet.pay_invoice_background'."
                    | "missing background payment grant"
                    | "missing wallet background grant"
                    | "background grant disabled"
                    | "payment exceeds max amount"
                    | "Background payment destination not allowed."
                    | "Background payments to the same wallet are not allowed."
                    | "Could not validate background payment destination."
                    | "external destination not allowed"
                    | "destination wallet is not owned by user"
                    | "wallet cannot send payments"
                    | "shared wallet"
                    | "extension disabled for user"
                    | "extension access revoked"
            )
        )
}

#[cfg(test)]
mod recovery_tests {
    use super::*;

    #[test]
    fn destination_denials_require_no_evidence_of_dispatch() {
        for reason in [
            "Background payment destination not allowed.",
            "Background payments to the same wallet are not allowed.",
            "Could not validate background payment destination.",
        ] {
            let mut p = wit::PayResponse {
                ok: false,
                error: Some(reason.into()),
                checking_id: None,
                payment_hash: None,
                status: None,
                amount_msat: 0,
                fee_msat: 0,
                pending: false,
                success: false,
                payment_request: None,
            };
            assert!(grant_denied(&p));
            p.pending = true;
            assert!(!grant_denied(&p));
            p.pending = false;
            p.payment_hash = Some("ab".repeat(32));
            assert!(!grant_denied(&p));
            p.payment_hash = None;
            p.error = Some(format!("Payment failed: {reason}"));
            assert!(!grant_denied(&p));
            p.error = Some("timeout".into());
            assert!(!grant_denied(&p));
        }
    }

    #[test]
    fn only_a_known_grant_denial_without_dispatch_evidence_releases_the_slot() {
        let mut p = wit::PayResponse {
            ok: false,
            pending: false,
            success: false,
            checking_id: None,
            payment_request: None,
            payment_hash: None,
            status: None,
            amount_msat: 0,
            fee_msat: 0,
            error: Some("payment exceeds max amount".into()),
        };
        assert!(grant_denied(&p));
        p.pending = true;
        assert!(!grant_denied(&p));
        p.pending = false;
        p.checking_id = Some("id".into());
        assert!(!grant_denied(&p));
        p.checking_id = None;
        p.error = Some(
            "Extension 'withdrawlinks' is missing permission 'wallet.pay_invoice_background'."
                .into(),
        );
        assert!(grant_denied(&p));
        p.error = Some("Payment failed: payment exceeds max amount".into());
        assert!(!grant_denied(&p));
        p.error = Some("timeout".into());
        assert!(!grant_denied(&p));
        p.error = None;
        assert!(!grant_denied(&p));
    }

    #[test]
    fn hash_recovery_requires_exact_tag_reference_direction_and_amount() {
        let mut row = wit::HistoryItem {
            tag: Some("withdrawlinks".into()),
            memo: Some("Voucher [wl_123]".into()),
            payment_hash: "abc".into(),
            amount_msat: -25_000,
            status: "success".into(),
        };
        assert!(matches_payout(&row, "abc", 25_000, "Voucher [wl_123]"));
        assert!(!matches_payout(&row, "abc", 25_000, "Voucher [wl_other]"));
        assert!(!matches_payout(
            &row,
            "different",
            25_000,
            "Voucher [wl_123]"
        ));
        assert!(!matches_payout(&row, "abc", 26_000, "Voucher [wl_123]"));
        row.amount_msat = 25_000;
        assert!(!matches_payout(&row, "abc", 25_000, "Voucher [wl_123]"));
        row.amount_msat = -25_000;
        row.tag = Some("other".into());
        assert!(!matches_payout(&row, "abc", 25_000, "Voucher [wl_123]"));
    }
}
