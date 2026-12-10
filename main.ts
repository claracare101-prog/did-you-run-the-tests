// The Funniest 'Did You Run the Tests?' Excuse — make.fun entry (T1A).
// Writes the single winning line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt), byte-for-byte, every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I ran the tests. All 47 passed on my machine at 2:14 a.m. — then CI ran them on Node 18 while I'm on Node 20, and the date parser decided February has 31 days. The tests are fine. Time is the bug.";

// Runtime self-check: the gate accepts only UTF-8 text of 1-199 characters,
// a single line, not only whitespace. Fail loudly instead of writing an
// invalid entry.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 199) {
  console.error(`entry must be 1-199 characters, got ${chars.length}`);
  process.exit(1);
}
if (LINE.includes("\n")) {
  console.error("entry must be a single line");
  process.exit(1);
}
if (LINE !== LINE.trim()) {
  console.error("entry must not start or end with whitespace");
  process.exit(1);
}
if (LINE.trim().length === 0) {
  console.error("entry must not be only whitespace");
  process.exit(1);
}
if (Buffer.from(LINE, "utf8").toString("utf8") !== LINE) {
  console.error("entry must be valid UTF-8");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${join(outDir, "entry.txt")}: ${chars.length} characters`);
