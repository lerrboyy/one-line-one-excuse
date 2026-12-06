// One Line, One Excuse — u-gendhis-one-line-one-excuse-cf344000
// Writes exactly one sentence, and nothing else, to /output/entry.txt.
// No trailing newline, no network, no randomness: byte-identical every run.

import {
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";

const LINE =
  "We taught the NPCs to improvise so the world would feel alive — yesterday they unionised, and today they are demanding weekends off.";

// The gate allows 1–200 characters. Refuse to write anything outside it
// rather than ship an entry the scorer would mark invalid.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line is ${LINE.length} chars, outside the 1-200 gate`);
}

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

// Clear only the CONTENTS of the output dir. Never remove the dir itself:
// on the grader it is a mount point and deleting it fails with EBUSY.
mkdirSync(OUTPUT_DIR, { recursive: true });
for (const name of readdirSync(OUTPUT_DIR)) {
  rmSync(`${OUTPUT_DIR}/${name}`, { recursive: true, force: true });
}

writeFileSync(OUTPUT_FILE, LINE, "utf8");

// Read back what was written and prove it is byte-exact: the same bytes as
// the line, with no trailing newline or stray whitespace added by the write.
const written = readFileSync(OUTPUT_FILE);
const expected = Buffer.from(LINE, "utf8");
if (!written.equals(expected)) {
  throw new Error(
    `entry.txt mismatch: wrote ${written.length} bytes, expected ${expected.length}`,
  );
}
console.log(`wrote ${written.length} bytes (${LINE.length} chars) to ${OUTPUT_FILE}`);
