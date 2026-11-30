// Defend Your Weirdest Food Combo in One Line
// Writes a single-line defence of a strange food pairing to /output/entry.txt.
// Node 22, stdlib only. Deterministic: same input, same bytes, every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Pickles in a milkshake works because the cold cream tames the vinegar bite while the brine cuts the sweetness \u2014 sour, sweet and cold, all arguing at once and somehow agreeing.";

// Gate (sealed scorer): /output/entry.txt must be UTF-8 text of 1-199
// characters, not only whitespace, and a single line. Count characters as
// Unicode code points, not UTF-16 code units, so astral-plane characters
// count once, the way the scorer counts them.
function selfCheck(line: string): void {
  const len = [...line].length;
  if (len < 1 || len > 199) {
    throw new Error(`gate: line must be 1-199 characters, got ${len}`);
  }
  if (line.trim().length === 0) {
    throw new Error("gate: line must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("gate: entry must be a single line");
  }
}

selfCheck(LINE);

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");

// Read the file back and confirm it holds exactly what was intended,
// so a partial or mangled write is caught here instead of at the gate.
if (readFileSync(outPath, "utf8") !== LINE + "\n") {
  throw new Error("verify: /output/entry.txt does not match the entry line");
}
