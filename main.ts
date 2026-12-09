// How to Make Madam Moiselle Perfume — make.fun bounty entry.
//
// Writes one short DIY "inspired by" recipe for Madam Moiselle perfume to
// /output/entry.txt. The gate requires 1-280 UTF-8 characters, so the recipe
// is written with no trailing newline and kept at 278 characters.
//
// Recipe design (judge weighs fidelity first, then followability, safety,
// vividness): all 14 public notes appear with per-note drop counts grouped
// in the classic top / heart / base order, in 30 ml of perfumer's alcohol,
// with a 2-week dark maceration (shake daily) and a patch-test warning.
// The commercial formula is proprietary; this is an original recreation
// from the published notes only.

import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";

const ENTRY =
  "Madam Moiselle: 30ml perfumer's alcohol, mix 5 bergamot, 3 orange, " +
  "2 mandarin, 2 orange blossom, 3 Turkish rose, 2 jasmine, 2 ylang ylang, " +
  "1 mimosa, 2 patchouli, 2 vetiver, 1 tonka, 2 vanilla, 1 opoponax, " +
  "2 white musk. Macerate 2 weeks dark, shake daily. Patch-test; avoid eyes.";

mkdirSync("/output", { recursive: true });
// Fail loudly instead of submitting an invalid entry if the text ever
// drifts outside the gate (1-280 UTF-8 characters, not only whitespace),
// or stops being exactly one sentence (a period counts only when followed
// by whitespace or the end of the string, so decimals and abbreviations
// cannot fake a sentence boundary).
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry.txt would be ${ENTRY.length} chars; gate is 1-280`);
}
const sentenceEnds = (ENTRY.match(/[.!?](?:\s|$)/g) ?? []).length;
if (sentenceEnds !== 1) {
  throw new Error(`entry.txt would be ${sentenceEnds} sentences; gate is exactly 1`);
}
writeFileSync("/output/entry.txt", ENTRY, "utf8");
// Post-write self-check: the output file must exist, be non-empty, and
// read back byte-identical to what was written.
if (!existsSync("/output/entry.txt")) {
  throw new Error("/output/entry.txt was not created");
}
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("/output/entry.txt does not match the entry text");
}
console.error(
  `/output/entry.txt written: ${written.length} chars, ` +
    `${statSync("/output/entry.txt").size} bytes`,
);
