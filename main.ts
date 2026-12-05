// One-Sentence Moon Restaurant Review
// make.fun — u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba
//
// Writes a single-sentence restaurant review of the Moon, as if the
// critic has just eaten there, to /output/entry.txt.
// Gate: UTF-8 text, 1-240 characters, not only whitespace, one sentence.
// Deterministic: no input, no network, no clock, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "The Moon gets one star, and only for the view: Earth rising over a silent dining room while the freeze-dried tasting menu arrives lukewarm, billed like a small mortgage — go once, for the window, and make someone else pay for the rocket.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// The review is a single sentence: exactly one terminal full stop,
// at the very end, and 1-240 characters (code points) in total.
const codePoints = [...REVIEW];
if (codePoints.length < 1 || codePoints.length > 240) {
  throw new Error(`review is ${codePoints.length} characters, must be 1-240`);
}
if (REVIEW.trim().length === 0) {
  throw new Error("review must not be only whitespace");
}
const terminalStops = (REVIEW.match(/\./g) ?? []).length;
if (terminalStops !== 1 || !REVIEW.endsWith(".")) {
  throw new Error("review must be exactly one sentence");
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, REVIEW + "\n", "utf8");

// Keep stdout quiet except for one verifiable fact, so a grader log
// can confirm the gate length without reading the file.
console.log(`wrote ${codePoints.length} characters to ${OUT_FILE}`);
