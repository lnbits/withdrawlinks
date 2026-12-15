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
    let mut a = Attempt {
        link: snapshot.id.clone(),
        hash: inv.payment_hash.ok_or("Missing payment hash")?,
        invoice: pr.into(),
        slot,
        amount: inv.amount_msat.ok_or("Missing amount")?,
        state: "reserved".into(),
        checking: None,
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
        description: snapshot.terms.title,
        extra: vec![("withdrawal_link_id".into(), a.link.clone())],
    });
    if !result.ok || result.payment_hash.as_ref() != Some(&a.hash) || result.amount_msat != a.amount
    {
        return Err("Unconfirmed payment. The voucher is reserved for review");
    }
    a.checking = result.checking_id.filter(|s| !s.is_empty());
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
pub fn reconcile(_: Value) -> Result {
    let (attempts, _) = page::<Attempt>("attempts", json!({"state":"pending"}), 0, 8)?;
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
    let check = a
        .checking
        .as_deref()
        .ok_or("Unknown outgoing ID. Manual review required")?;
    let p = wit::refresh_payment(&wit::RefreshPaymentRequest {
        wallet_id: l.terms.wallet.clone(),
        checking_id: check.into(),
    });
    if p.checking_id != check || p.payment_hash != a.hash || p.amount_msat != a.amount {
        return Err("Payment identity mismatch");
    }
    finish(a, p.success, p.pending, Some(&p.status))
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
