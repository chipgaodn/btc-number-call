# Thinking — Call the Bitcoin number

## What the bounty wants

One definite Bitcoin price for 00:00 UTC on 8 December 2026, plus one
sentence of reasoning. The judge never scores whether the number turns out
right; it compares pairs of entries on whether the number is paired with a
real reason, whether the driver is named and causal, whether the claim is
specific enough to check, whether the reason supports the size and direction
of the move, and whether it is clear in one pass. So the reasoning has to
carry the entry, not the number.

## What I found (researched 6 Dec 2026, ~01:15 UTC)

- BTC fell off a cliff: $52,853 close on 3 Dec, $45,500 on 4 Dec, a
  capitulation wick to $40,833 on 5 Dec, bouncing near $42,958 early on
  6 Dec (Binance BTC/USDT).
- The trigger was a 2 Dec NSA/CISA/White House advisory about
  post-quantum cryptography. A joint government statement said there was
  no immediate widespread threat — so the crash was leverage unwinding,
  not a demonstrated security breach.
- The numbers behind the flush: roughly $8.3B of net futures selling,
  $3.6B of liquidations in 24 hours with 85% of them longs, and $535.7M
  of spot ETF outflows on 4 Dec.
- The next real catalyst is the Fed's decision on 9 December, two days
  after the target moment, with rate-hike odds above 90%.

## The call and why

I picked $43,100 for 00:00 UTC on 8 December 2026. The logic is a
two-sided squeeze, not a trend call:

1. Downside is exhausted: the leveraged longs are already liquidated,
   so the forced selling that drove the crash has nothing left to force.
   Price stops falling.
2. Upside is capped: with a Fed decision two days out and hike odds over
   90%, nobody wants to chase a bounce into that event, and the $45,500
   4 Dec close now acts as resistance. Price stops rising.

So price pins in the low $43,000s — a small drift down from the ~$43,300
bounce level, not a recovery and not a fresh leg down. The reason names
checkable quantities ($3.6B liquidations, 85% longs, 90% hike odds,
$45,500 level, 9 Dec date), and the number it implies is modest, which
fits a market caught between an exhausted flush and an event it is
afraid to trade into.

## How this differs from the sibling entry

The sibling entry for the 7 Dec close called $44,250 on a technical
double-bottom story ($42,000 held twice, bounce stalls under resistance).
This entry uses a different driver (liquidation exhaustion + Fed ceiling),
a different number ($43,100), and a different target moment (8 Dec),
so the two entries do not compete with each other on the same reasoning.

## The program

`main.ts` is a fixed constant string — no clock, no network, no
randomness. It self-checks before writing: exactly three dollar amounts
(the call plus the two levels in the reasoning), no range, 1–280
characters, at most two sentences, then writes `/output/entry.txt`.
