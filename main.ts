// The Funniest One-Line Excuse for Being Late — make.fun entry (program/v1).
// Writes one original one-line excuse to /output/entry.txt.
// Node 22, stdlib only, no network, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I was on time, but then time itself filed a restraining order and I legally had to stay 500 feet away.";
const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// The gate counts characters: 1 to 120, not only whitespace, one line.
const charCount = [...EXCUSE].length;
if (charCount < 1 || charCount > 120) {
  throw new Error(`excuse is ${charCount} characters, gate needs 1-120`);
}
if (EXCUSE.trim().length === 0) {
  throw new Error("excuse is only whitespace");
}
if (EXCUSE.includes("\n") || EXCUSE.includes("\r")) {
  throw new Error("excuse must be a single line");
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, EXCUSE, "utf8");

console.log(`wrote ${charCount} characters to ${OUT_FILE}`);
