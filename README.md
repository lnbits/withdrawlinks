# Withdraw Links

A Rust WASM migration of **[LNbits Withdraw](https://github.com/lnbits/withdraw/tree/143c034089d8177162a83f6e3a45af14665fac6f)**. The original MIT license, contributor credits, forms and icon are retained.

**Unreleased development build.** Requires [LNbits dev 8cb59c1](https://github.com/lnbits/lnbits/commit/8cb59c1d92a57280687e5729b7a15babe443eef2). The tagged 1.7.1 host lacks storage transactions and payment refresh. Printing requires the [HTML print bridge](https://github.com/lnbits/lnbits/pull/4451). Fresh installations only. No Python data import.

Choose Quick vouchers for fixed denominations or Advanced withdraw links for a range, currency, cooldown, expiry, webhooks and unique codes. Each link belongs to an owned Lightning wallet. Each voucher grants spending authority to its holder. Keep QR codes, share links and downloaded CSVs private. The public display link rotates through the remaining codes for a unique series. A single unique voucher does not disclose the display credential.

## Voucher downloads

With the `ext.download` grant, an authenticated owner can download active vouchers from **GET** `/api/v1/ext/withdrawlinks/links/{id}/vouchers.csv`. The file contains a single LNURL column. Anyone holding a code can request a withdrawal. The dashboard still offers its confirmed CSV export.

## Printing vouchers

Choose **Preview vouchers** to check the bundled artwork or your approved JPEG or PNG design. **Print vouchers** includes the artwork, amount, expiry when present and the QR code. **Print plain labels** sends only the title, QR and amount or expiry. Each code can authorize a withdrawal. Keep printouts private.

LNbits asks you to confirm each batch. Artwork prints up to two vouchers per A4 sheet. A plain batch holds up to 50 QR codes. The extension sends smaller batches when necessary to stay within the 1 MiB HTML limit. Cancelling a confirmation stops the remaining batches. The host retrieves approved artwork without voucher codes or webhook headers. Printing uses embedded images with no network access.

## Setup

Build the package below. In an isolated LNbits instance use a development WASM manifest pointing to the verified ZIP and its digest. Install with the extension manager, approve the permissions, activate, then enable for the account. Use HTTPS or Tor. The test runner supplies a temporary local registry, database and FakeWallet automatically.

To redeem a voucher in a wallet on the same LNbits instance, create it using the scheme, host and port configured in `LNBITS_BASEURL`. The instance's callback URL rules must also allow that origin, including the port for local development.

- Private storage read, write and transaction permissions keep invoice reservations, link counters and outcomes together.
- Wallet listing selects an owned wallet. Background payment requires a separate per-wallet grant with an external destination policy and a per-payment cap. Choose a cap that covers the expected fiat value.
- Utilities validate BOLT11 amounts, generate a random secret and convert fiat to sats. Fiat amounts use at most two decimal places. The rate is checked again on redemption.
- When LNbits explicitly rejects a wallet grant before sending, the voucher becomes available again. Request a fresh invoice. The rejected invoice hash remains blocked.
- User scheduling and payment refresh reconcile pending payouts. The wallet memo includes a random payout reference. If the reply was lost, `wallet.payments.read` lets the schedule or owner find the outgoing payment and match the reference, extension tag, hash and exact amount before using payment refresh. Each lookup checks up to 400 outgoing Withdraw Links payments since reservation. Unknown outcomes and old reservations with no reference or checking ID stay reserved for review. Never resend based on a timeout.
- HTTP access starts with no allowed origins. The administrator must explicitly approve the exact public HTTPS webhook and remote artwork origins. Webhook headers and body are write-only. The recipient receives the invoice, hash, link ID and configured body. Check the owner-only status route for delivery results.

The management API starts at `/api/v1/ext/withdrawlinks/links` and uses an account session. Include the server origin on creation and the latest revision on update. Existing Python URL paths and API keys are not interchangeable. The LNURL endpoint advertises amounts in msat. A successful callback invalidates its challenge.

## Build and verification

Use Rust 1.96.1, Node 24, Python 3.12 and the pinned LNbits checkout. Set LNBITS_REGISTRY_PATH to a clone of lnbits/lnbits-extensions-wasm at 92c5bc97a865140e1fdedfa899c905466f1a76a8.

```sh
rustup target add wasm32-wasip2
npm ci --ignore-scripts
make check
make package
(cd "$LNBITS_CORE_PATH" && uv sync --frozen && npm ci && npx playwright install chromium)
make test-integration PYTHON="$LNBITS_CORE_PATH/.venv/bin/python"
```

Set PYTHON_SOURCE to an isolated clone of the original project for paired Playwright captures. TEST_PORT defaults to 18004. The test installs the compiled ZIP and exercises activation, two accounts, redemption, contention, replay and layouts. To test a future published entry, unset PYTHON_SOURCE and set TEST_PUBLISHED=1.

## Known limitations and release

- NFC writing depends on browser access to Web NFC in the sandbox. Physical tags and printers are unverified. No real payment backend or live webhook is used.
- After all checks, comparison and main CI pass, tag that commit v0.1.0. The tag workflow verifies the ZIP, passes the same artifact with SHA256SUMS to the release job, and publishes both. Verify anonymous downloads and wait for a compatible numbered core before registration.

## Synthetic test captures

![Desktop management view](screenshots/wasm-1440-light.png)
![Quick vouchers in dark mode](screenshots/wasm-1440-dark-quick.png)
![Mobile list in dark mode](screenshots/wasm-390-dark.png)

The sandbox limits a modal's backdrop to the extension frame. The LNbits sidebar and toolbar stay visible.

See [third-party notices](THIRD_PARTY_LICENSE) for the LNbits bridge and WIT adaptations.
