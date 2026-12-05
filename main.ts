// sell-comb-bald-man — one-line pitch entry for make.fun.
// Writes the entry line to <output-dir>/entry.txt.
// Output dir: $MAKEFUN_OUTPUT_DIR, or /output when unset (harness default).
// Deterministic, offline, Node standard library only.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Our $11.99 pocket comb smooths your last three temple strands before client calls, scratches that unreachable scalp itch mid-commute, and proves you haven't fully committed to the bald look.";

// Self-checks: the entry must be exactly one line, 1-199 chars, non-blank.
const charCount = [...ENTRY].length;
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  console.error("Invalid entry: must be a single line.");
  process.exit(1);
}
if (charCount < 1 || charCount > 199) {
  console.error(`Invalid entry: ${charCount} characters, expected 1-199.`);
  process.exit(1);
}
if (ENTRY.trim().length === 0) {
  console.error("Invalid entry: blank-only line.");
  process.exit(1);
}
console.log(`Entry OK: single line, ${charCount} characters.`);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Write-back check: what landed on disk must be exactly the entry.
if (readFileSync(outPath, "utf8") !== ENTRY) {
  console.error("Write-back check failed: entry.txt does not match the entry.");
  process.exit(1);
}
console.log(`Wrote ${outPath}`);
