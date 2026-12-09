// ETH Tomorrow: Sharpest Price Call Wins — program/v1 entrypoint.
// Holds the call as a const, validates it (1-2 sentences, one line,
// 1-240 characters, committed direction + catalyst + exact
// invalidation level present) and writes it to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output), then prints it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The call, grounded 9 Dec 2026 ~07:00 WIB: ETH ~$1,433, -1.4% in 24h
// and -14% in 7 days after bouncing $1,327 (6 Dec low) to $1,518
// (7 Dec high). The 61.8% retracement of that bounce sits at $1,400
// ($1,518 - 0.618 x $191 = $1,400), confluent with the round number.
// US spot ETH ETFs bled $33.6M on 7 Dec; tomorrow (10 Dec) brings US
// CPI, the one print that can extend that outflow streak and snap
// the retracement. Direction commits down through $1,380; a 4-hour
// close back above $1,467 (8 Dec high zone) voids the call exactly.
const ENTRY =
  "ETH below $1,380 by 23:59 WIB tomorrow: hot CPI extends Dec 7's $33.6M spot-ETF outflow and breaks $1,400, the 61.8% retrace of the $1,327-to-$1,518 bounce. Void on a 4-hour close above $1,467.";

const CHAR_LIMIT = 240;

function reject(reason: string): never {
  throw new Error("entry rejected: " + reason);
}

if (ENTRY.length < 1 || ENTRY.length > CHAR_LIMIT) {
  reject(`length ${ENTRY.length} is outside the 1-${CHAR_LIMIT} character gate.`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  reject("entry must be a single line with no line breaks.");
}
if (ENTRY.trim() !== ENTRY || ENTRY.trim().length === 0) {
  reject("entry must not be only whitespace or carry edge whitespace.");
}
if (ENTRY.includes("  ")) {
  reject("entry must not contain double spaces.");
}
// 1-2 sentences: sentence-ending full stops are counted after removing
// decimal points inside figures ("$33.6M", "61.8%"), which are not
// sentence boundaries.
const withoutDecimals = ENTRY.replace(/(\d)\.(\d)/g, "$1$2");
const sentences = withoutDecimals.split(".").filter((s) => s.trim().length > 0);
if (sentences.length < 1 || sentences.length > 2 || !ENTRY.endsWith(".")) {
  reject("entry must be 1-2 sentences ending in a full stop.");
}
if (/[!?;]/.test(ENTRY)) {
  reject("entry must not contain ! ? or ; — plain sentences only.");
}
// The three required parts, checked literally: a committed direction
// with a target price, one named catalyst, and an exact invalidation.
for (const required of ["below $1,380", "CPI", "Void on a 4-hour close above $1,467"]) {
  if (!ENTRY.includes(required)) {
    reject(`entry is missing required element: ${required}`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, "entry.txt");
writeFileSync(target, ENTRY, "utf8");

const roundTrip = readFileSync(target, "utf8");
if (roundTrip !== ENTRY) {
  reject("entry.txt read back differently from the line it was written from.");
}

console.log(ENTRY);
