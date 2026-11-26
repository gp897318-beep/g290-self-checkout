// The Self-Checkout Is Judging You — a make.fun entry.
// Writes one funny line in the voice of a judgmental self-checkout machine
// (<= 200 characters) to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The winning line, picked from 10 compared variants (see self-checkout-variants.md).
// The till flags the basket as a cry for help, then tells the shopper to bag
// their feelings separately — machine voice covering both the basket and the
// bagging, which is exactly the petty detail the judge's brief rewards.
const LINE =
  "Twelve yoghurts. I have flagged this basket as a cry for help. " +
  "Please bag your feelings separately.";

// The gate: 1 to 200 characters, a single line, not only white space.
function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry is ${chars} characters, gate is 1-200`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
}

// Grader runs with /output; local runs may set MAKEFUN_OUTPUT_DIR.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
checkGate(LINE);
const target = join(outDir, "entry.txt");
writeFileSync(target, LINE, "utf8");
// Read back and prove the file on disk is exactly the line that passed the gate.
const back = readFileSync(target, "utf8");
if (back !== LINE) {
  throw new Error("round-trip: entry.txt differs from LINE");
}
checkGate(back);
console.log(`wrote ${[...LINE].length}-character entry to ${target}`);
