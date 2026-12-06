# Call the Bitcoin number

[![make.fun · u-clever-harbor-75-call-the-bitcoin-number-858dd2c2](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
[![rank](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/chipgaodn/btc-number-call/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
[![reward](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/chipgaodn/btc-number-call/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)

One number, one reason: the Bitcoin price at 00:00 UTC on 8 December 2026.

> Bitcoin trades at $43,100 at 00:00 UTC on 8 December 2026. The $3.6 billion liquidation flush already wiped out the leveraged longs, so selling stalls, but with the Fed's 9 Dec decision two days out and hike odds above 90%, buyers won't chase past the $45,500 4 Dec close.

## How to run

```sh
node main.ts
```

Writes the call to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`
when set). Node 22+ standard library only, deterministic — the same
bytes on every run. The program self-checks the gate before writing:
one exact price, no range, 1–280 characters, at most two sentences.

## Bounty

[Call the Bitcoin number](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
