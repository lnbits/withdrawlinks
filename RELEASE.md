# Withdraw Links 0.1.0 development prerelease

Rust WASM migration of [lnbits/withdraw](https://github.com/lnbits/withdraw/tree/143c034089d8177162a83f6e3a45af14665fac6f). Create LNURL withdrawals with usage limits, expiry and unique vouchers.

Requires LNbits 1.8.0-rc1 or later. Tested against LNbits dev `65ac92cb83845e841560c122f2f4f53720c8f9ae`. The numbered 1.7.1 release lacks storage transactions. Install the attached `withdrawlinks-0.1.0.zip` after checking SHA256SUMS. Fresh installs only.

Handles destination and self-payment denials before dispatch while preserving reservations for uncertain payments.
