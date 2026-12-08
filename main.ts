// Entry: Why Every Variable Is Now data2 — The One-Liner.
// Writes the one-liner to /output/entry.txt (1-200 chars, one line).
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Code review asked for consistent naming, so I renamed all 1,847 variables to data2. All 412 tests pass. I see no problem.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
console.log(`Wrote ${entry.length} chars to ${outDir}/entry.txt`);
