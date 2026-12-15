# Withdraw Links

A Rust WASM migration of **[LNbits Withdraw](https://github.com/lnbits/withdraw/tree/143c034089d8177162a83f6e3a45af14665fac6f)**. The original MIT license, contributor credits, forms and icon are retained.

**Unreleased development build.** Requires [LNbits dev e3a66e8](https://github.com/lnbits/lnbits/commit/e3a66e8035a8708cae1614312dadfe57cd26d21e). The project version string is 1.7.1, but the tagged 1.7.1 host lacks storage transactions and payment refresh. Fresh installations only. No Python data import.

Choose Quick vouchers for fixed denominations or Advanced withdraw links for a range, currency, cooldown, expiry, webhooks and unique codes. Each link belongs to an owned Lightning wallet. Each voucher grants spending authority to its holder. Keep QR codes, share links and downloaded CSVs private. The public display link rotates through the remaining codes for a unique series. A single unique voucher does not disclose the display credential.

## Missing features

- **Printing voucher artwork.** **Preview vouchers** shows two vouchers per sheet with bundled artwork or an approved JPEG or PNG. The LNbits print dialog strips HTML and images. Use **Print plain labels** to confirm printing QR codes in batches of up to 50. The preview fetches remote artwork without sending voucher codes or webhook headers. Run `node --test dev/print.test.cjs` to check the label batches.
- **Direct CSV downloads.** The host disallows the headers and media type used by the original attachment endpoint. Export the CSV from the dashboard and confirm the download in LNbits.

## Setup

Build the package below. In an isolated LNbits instance use a development WASM manifest pointing to the verified ZIP and its digest. Install with the extension manager, approve the permissions, activate, then enable for the account. Use HTTPS or Tor. The test runner supplies a temporary local registry, database and FakeWallet automatically.

- Private storage read, write and transaction permissions keep invoice reservations, link counters and outcomes together.
- Wallet listing selects an owned wallet. Background payment requires a separate per-wallet grant with an external destination policy and a per-payment cap. Choose a cap that covers the expected fiat value.
- Utilities validate BOLT11 amounts, generate a random secret and convert fiat to sats. Fiat amounts use at most two decimal places. The rate is checked again on redemption.
- User scheduling and payment refresh reconcile pending payouts with a returned outgoing checking ID. Uncertain submissions without directional evidence remain reserved for investigation. Never submit another payment based only on a timeout.
- HTTP access starts with no allowed origins. The administrator must explicitly approve the exact public HTTPS webhook and remote artwork origins. Webhook headers and body are write-only. The recipient receives the invoice, hash, link ID and configured body. Check the owner-only status route for delivery results.

The management API starts at `/api/v1/ext/withdrawlinks/links` and uses an account session. Include the server origin on creation and the latest revision on update. Existing Python URL paths and API keys are not interchangeable. The LNURL endpoint advertises amounts in msat. A successful callback invalidates its challenge.

## Build and verification

Use Rust 1.96.1, Node 24, Python 3.12 and the pinned LNbits checkout. Set LNBITS_REGISTRY_PATH to a clone of lnbits/lnbits-extensions-wasm at f8fc89e69dd1ee6c6a90f42f33405ddf7cf25687.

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
- Release is on hold until these gaps are resolved. After all checks, comparison and main CI pass, tag that commit v0.1.0. The tag workflow verifies the ZIP, passes the same artifact with SHA256SUMS to the release job, and publishes both. Verify anonymous downloads and wait for a compatible numbered core before registration.

## Synthetic test captures

![Desktop management view](screenshots/wasm-1440-light.png)
![Quick vouchers in dark mode](screenshots/wasm-1440-dark-quick.png)
![Mobile list in dark mode](screenshots/wasm-390-dark.png)

The sandbox limits a modal's backdrop to the extension frame. The LNbits sidebar and toolbar stay visible.

See [third-party notices](THIRD_PARTY_LICENSE) for the LNbits bridge and WIT adaptations.
