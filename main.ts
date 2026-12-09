// Describe Your Cat in One Line — make.fun entry program.
// Validates the one-line entry (1-200 chars, one line, one sentence,
// printable ASCII, tidy spacing), writes it as entry.txt into
// $MAKEFUN_OUTPUT_DIR (default /output) with mode 644, then verifies
// the file reads back byte-identical before reporting success.
// No dependencies; run with: node main.ts
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "By March, grey Juniper had stolen 17 hair ties from the bathroom drawer; I wear my last one on my wrist now, while she sleeps in the evidence box labeled HAIR TIES.";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

if (ENTRY.length < 1 || ENTRY.length > 200) {
  fail(`entry must be 1-200 characters, got ${ENTRY.length}`);
}
if (/[\r\n]/.test(ENTRY)) {
  fail("entry must be exactly one line");
}
if (!/^[\x20-\x7e]+$/.test(ENTRY)) {
  fail("entry must be printable ASCII");
}
const sentenceEnders = ENTRY.match(/[.!?]/g) ?? [];
if (sentenceEnders.length !== 1 || !/[.!?]$/.test(ENTRY)) {
  fail("entry must be exactly one sentence ending in . ! or ?");
}
if (ENTRY !== ENTRY.trim() || / {2}/.test(ENTRY) || / [.,;:!?]/.test(ENTRY)) {
  fail("entry spacing must be tidy: no edge, double, or pre-punctuation spaces");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);

const written = readFileSync(outPath);
if (!written.equals(Buffer.from(ENTRY, "utf8"))) {
  fail("read-back verification failed: output is not byte-identical");
}

console.log(ENTRY);
console.log(`characters: ${ENTRY.length} / 200`);
console.log(`written: ${outPath}`);
