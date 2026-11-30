// Defend Your Weirdest Food Combo in One Line
// Writes a single-line defence of a strange food pairing to /output/entry.txt.
// Node 22, stdlib only. Deterministic: same input, same bytes, every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Pickles in a milkshake works because the cold cream tames the vinegar bite while the brine cuts the sweetness \u2014 sour, sweet and cold, all arguing at once and somehow agreeing.";

// Gate (sealed scorer): /output/entry.txt must be UTF-8 text of 1-199
// characters, not only whitespace, and a single line.
function selfCheck(line: string): void {
  if (line.length < 1 || line.length > 199) {
    throw new Error(`gate: line must be 1-199 characters, got ${line.length}`);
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
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
