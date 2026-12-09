# Test results

Real local runs, Node v24.22.1, 2026-12-09.

## Run 1

Command: `MAKEFUN_OUTPUT_DIR=/tmp/out-qa node main.ts`

Output (stdout, exit 0):

```
ETH below $1,380 by 23:59 WIB tomorrow: hot CPI extends Dec 7's $33.6M spot-ETF outflow and breaks $1,400, the 61.8% retrace of the $1,327-to-$1,518 bounce. Void on a 4-hour close above $1,467.
```

- `/tmp/out-qa/entry.txt`: 193 bytes, identical to the repo
  `entry.txt` (`cmp` clean), no trailing newline.
- Python check: 193 characters (cap 240), 32 words, 2 sentences.
- `.makefun/owner.json`: 58 bytes, valid JSON, wallet
  `G9dDsodYieJBpsE5wBZS2drwBBRrRCF6ait6z7fhdod`.
- `README.md` contains 3 live make.fun badges (bounty, rank, reward).
- `LICENSE` line 1: `SPDX-License-Identifier: MIT`.
- Package files: `.makefun/owner.json`, `LICENSE`, `README.md`,
  `entry.txt`, `main.ts`, `TEST_RESULTS.md`.

## Validation inside main.ts

The entrypoint rejects, before writing anything: length outside
1–240 characters, any line break, edge/only whitespace, double
spaces, anything other than 1–2 sentences ending in a full stop
(decimal points in figures excluded), any `!`, `?` or `;`, and a
missing direction target, catalyst, or invalidation level. After
writing, it reads `entry.txt` back and fails if the round-trip
differs from the line.

## Grounding

ETH ≈ $1,433 checked 9 Dec 2026 ~07:00 WIB (CoinGlass $1,433.2 at
06:13 UTC+8; Finnhub/Binance $1,428.95 at 23:58 UTC 8 Dec); 6 Dec
low $1,327, 7 Dec high $1,518, 8 Dec high $1,467; spot ETH ETF net
outflows $33.6M on 7 Dec; CPI 10 Dec. 61.8% retracement of
$1,327→$1,518 = $1,400.
