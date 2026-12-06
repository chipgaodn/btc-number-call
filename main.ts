// Call the Bitcoin number: One Number, One Reason
// Entry for https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2
//
// The call (researched 2026-12-06 ~08:15 +07 / 01:15 UTC): BTC crashed from
// a $52,853 close on 3 Dec to $45,500 on 4 Dec and a capitulation wick to
// $40,833 on 5 Dec, then bounced to ~$42,958 by 01:10 UTC on 6 Dec
// (Binance BTC/USDT). The driver was leverage, not fundamentals: a Dec 2
// NSA/CISA post-quantum cryptography advisory triggered about $8.3B of net
// futures selling and $3.6B of liquidations in 24 hours, 85% of them longs,
// plus $535.7M of spot ETF outflows on 4 Dec. That flush is now spent —
// the leveraged longs are already gone, so the forced selling stalls.
// But the next catalyst, the Fed's 9 Dec decision, sits two days past the
// target moment with hike odds above 90%, so nobody bids aggressively into
// it and the bounce caps at the $45,500 4 Dec close turned resistance.
// Net: price drifts sideways-to-down and pins near $43,000 at 00:00 UTC
// on 8 Dec 2026. Distinct from the sibling $44,250 call for 7 Dec, which
// argued a technical double-bottom; this one argues liquidation exhaustion
// plus a Fed ceiling.
//
// Deterministic: the text below is a fixed constant; no clock, no network,
// no randomness. Every run writes byte-identical output.
//
// Revise 1 (2026-12-06): output-file existence check. The output directory
// is created with mkdirSync (recursive) before any write, and its existence
// is verified explicitly right before writing, so a missing output dir can
// never silently drop the entry — the run fails loudly instead.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bitcoin trades at $43,100 at 00:00 UTC on 8 December 2026. " +
  "The $3.6 billion liquidation flush already wiped out the leveraged longs, " +
  "so selling stalls, but with the Fed's 9 Dec decision two days out and hike " +
  "odds above 90%, buyers won't chase past the $45,500 4 Dec close.";

// Self-checks mirroring the gate: one exact price, no range, 1-280 chars.
// Fail loudly instead of writing an entry the gate would refuse.
const dollarAmounts = ENTRY.match(/\$\d[\d,]*/g) ?? [];
if (dollarAmounts.length !== 3) {
  // $43,100 (the call) plus $3.6 billion and $45,500 named in the reasoning.
  throw new Error(`expected 3 dollar amounts, found ${dollarAmounts.length}`);
}
if (/\$\d[\d,]*\s*[-–—]\s*\$/.test(ENTRY) || /\b(between|range)\b/i.test(ENTRY)) {
  throw new Error("entry must not contain a range");
}
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1-280 gate`);
}
const sentences = ENTRY.split(/(?<=[.!?])\s+/).filter(Boolean);
if (sentences.length > 2) {
  throw new Error(`entry has ${sentences.length} sentences, max 2`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
// Existence check: the output directory must exist before we write.
// mkdirSync above creates it (recursive); if it is still missing, the
// environment is broken and we must fail loudly, not write nowhere.
if (!existsSync(outDir)) {
  throw new Error(`output directory does not exist after mkdir: ${outDir}`);
}
writeFileSync(outPath, ENTRY + "\n", "utf8");
// Revise 2 (2026-12-06): write-back verification. Read the file back and
// confirm its bytes are exactly the entry text; throw on any mismatch so a
// partial or corrupted write can never pass as a valid entry.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY + "\n") {
  throw new Error(
    `write-back verification failed for ${outPath}: ` +
      `expected ${ENTRY.length + 1} bytes, read ${written.length} bytes`,
  );
}
console.log(`Wrote ${ENTRY.length} chars to ${outPath}`);
console.log(`Verified ${outPath}: ${written.length} bytes match the entry (${ENTRY.length} chars).`);
