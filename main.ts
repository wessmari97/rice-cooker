// What Your Rice Cooker Has Been Waiting to Say — make.fun bounty
// u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143.
//
// The entry is a single line, at most 140 characters, in the voice of a
// rice cooker that has waited twenty years to speak. The line below gives
// it a worker's grievance, not a robot uprising: two decades of keeping
// rice warm without one thank-you, and a small, dignified strike — tonight
// the lid stays shut until somebody asks how its day was. The comedy is in
// the scale: the demand is tiny, entirely reasonable, and twenty years
// overdue, which is why it lands as pathos first and a joke second.
//
// This program writes the line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt), byte for byte as the judge will read it,
// and refuses loudly if the text ever stops being one single line within
// 140 chars — a stray newline would break the "one line" contract even
// inside the character cap, so the gate checks for that explicitly.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "Twenty years I've kept your rice warm without one thank-you — tonight the lid stays shut until somebody asks how MY day was.";

if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  console.error(`entry refusal: line is ${LINE.length} characters, outside the gate's 1..140 cap`);
  process.exit(1);
}
if (/[\r\n]/.test(LINE)) {
  console.error('entry refusal: the line must be a single line, no line breaks allowed');
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
writeFileSync(join(outDir, 'entry.txt'), LINE);
console.log(`entry.txt delivered: "${LINE}" (${LINE.length} characters)`);
