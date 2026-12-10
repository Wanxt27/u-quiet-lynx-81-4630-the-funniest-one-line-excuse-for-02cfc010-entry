// The Funniest One-Line Excuse for Being Late — make.fun entry (program/v1).
// Writes one original one-line excuse to /output/entry.txt.
// Node 22, stdlib only, no network, no dependencies.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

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
// Remove only the target file, never the output directory itself.
rmSync(OUT_FILE, { force: true });
writeFileSync(OUT_FILE, EXCUSE, "utf8");

// Read the file back and confirm what landed is exactly what we wrote,
// with bytes and characters agreeing (the text is plain ASCII) and still
// exactly one line, so the gate sees the same 102 characters we checked.
const written = readFileSync(OUT_FILE, "utf8");
if (written !== EXCUSE) {
  throw new Error("written file does not match the excuse");
}
if (written.split("\n").length !== 1) {
  throw new Error("written file is not exactly one line");
}
const byteCount = Buffer.byteLength(written, "utf8");
if (byteCount !== charCount) {
  throw new Error(`byte count ${byteCount} != char count ${charCount}`);
}

console.log(`wrote ${charCount} characters (${byteCount} bytes) to ${OUT_FILE}`);
