// The Houseplant's Complaint, One Line — make.fun program/v1 entry.
// Writes a single text message from a thirsty houseplant to its owner
// after a week without water, to $MAKEFUN_OUTPUT_DIR/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Leaf four fell this morning, right onto your keys. You moved the leaf. Not the watering can.";

const words = line.trim().split(/\s+/).length;
if (line.length < 1 || line.length > 140) {
  throw new Error(`line must be 1-140 chars, got ${line.length}`);
}
if (words > 20) {
  throw new Error(`line must be at most 20 words, got ${words}`);
}
if (/\n/.test(line)) {
  throw new Error("line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, line, "utf8");

// Read the file back and confirm the gate holds on what was actually written.
const back = readFileSync(outFile, "utf8");
if (back !== line) {
  throw new Error("read-back mismatch: entry.txt does not match the line");
}
if (back.trim().length === 0 || back.length > 140 || back.split(/\s+/).length > 20) {
  throw new Error("read-back failed the gate");
}
console.log(`wrote ${line.length} chars, ${words} words to ${outFile} (read-back verified)`);
