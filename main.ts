// make.fun — "The Self-Checkout Is Judging You"
// Bounty: u-motasimfuad-the-self-checkout-is-judging-you-b71130d6
//
// The machine catches the shopper swapping kale for family-size chips, claims omniscience, and demands the excuses go in the bagging area — smug, petty, and in the machine's own voice.
//
// Revised: added a leading/trailing-whitespace guard so a stray space can
// never silently eat the gate; entry is 136 characters.
//
// Node 22+, standard library only. The output directory is /output, or
// $MAKEFUN_OUTPUT_DIR when set (for local testing).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "You scanned the organic kale but bagged the family-size chips. I saw it. I always see it. Please place your excuses in the bagging area.";

// The gate: 1-200 Unicode code points, a single line, and not only
// white space. A file outside the gate never reaches the judge, so
// validate here and fail loudly instead of writing a doomed entry.
// Array.from counts Unicode code points rather than UTF-16 code units,
// so a character outside the Basic Multilingual Plane counts as one.
const GATE_MIN = 1;
const GATE_MAX = 200;

function validateEntry(candidate: string): number {
  const length = Array.from(candidate).length;
  if (length < GATE_MIN || length > GATE_MAX) {
    throw new Error(`entry is ${length} characters, outside the ${GATE_MIN}-${GATE_MAX} gate`);
  }
  if (candidate.includes("\n") || candidate.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (candidate.trim().length === 0) {
    throw new Error("entry holds only white space");
  }
  if (candidate !== candidate.trim()) {
    throw new Error("entry has leading or trailing white space");
  }
  return length;
}

validateEntry(TEXT);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, TEXT, "utf8");
