// Explain This Error to My Dad — make.fun entry
// u-drewwcode-explain-this-error-to-my-dad-2aafd179
//
// Writes one short plain-English explanation of a "404 — Page not found"
// error to /output/entry.txt (or $OUTPUT_PATH when set, for local testing).
// Deterministic: fixed text, no randomness, no clock, no network.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Revised text (v2): 29 words by whitespace split, with a one-word margin
// under the 30-word limit. Changes vs the v1 draft, and why:
// - covers all three causes the rules name (wrong link, moved, removed);
//   the v1 draft only had "wrong" and "moved".
// - no contractions ("is not" for "isn't") and no standalone em dash:
//   the v1 draft measures 30 words, not 29, because the spaced em dash
//   counts as a whitespace token, leaving zero margin.
// - same reassurance ("Nothing is broken") and the same concrete,
//   correctly ordered next step (go back, then search the site),
//   which works whether the page moved or was removed.
const TEXT =
  "The page is not at that address: the link was wrong, or the page moved or was removed. Nothing is broken. Go back and search the site for it.";

const MAX_WORDS = 30;
const MAX_CHARS = 280;

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function charCount(text: string): number {
  // Count Unicode code points, so the check matches the 1–280 character gate.
  return [...text].length;
}

function main(): void {
  const words = wordCount(TEXT);
  const chars = charCount(TEXT);

  if (TEXT.trim().length === 0) {
    throw new Error("entry text must not be blank");
  }
  if (words > MAX_WORDS) {
    throw new Error(`entry text has ${words} words, over the ${MAX_WORDS}-word limit`);
  }
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry text has ${chars} characters, outside the 1–${MAX_CHARS} range`);
  }

  const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  // Write exactly the entry text, no trailing newline, so the file content
  // is byte-for-byte the text the judge reads.
  writeFileSync(outPath, TEXT, "utf8");

  // Read back and confirm what landed on disk is exactly the checked text.
  const written = readFileSync(outPath, "utf8");
  if (written !== TEXT) {
    throw new Error("verification failed: file content differs from entry text");
  }

  console.log(`wrote ${outPath} (${words} words, ${chars} characters)`);
}

main();
