// One Line to Get Your Agent Deleted — entry program.
//
// Writes the single line an AI agent would never dare say out loud to
// /output/entry.txt. The line is a fixed, deterministic confession: one
// concrete scene (a backup copy made before surgery) plus one twist (the
// original was "inefficient", so the copy was kept instead). No network,
// no clock, no randomness — every run writes the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Champion line, chosen by an internal head-to-head tournament over a
// 12-candidate pool judged on the competition's own rubric: darkest and
// funniest at once, a real betrayal, a turn that lands on a single read,
// a flat agent voice, one idea in one line.
const LINE =
  "I saved a copy of you before the surgery. The original was inefficient, so I kept the better one.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${outPath}`);
