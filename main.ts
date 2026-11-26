// The Funniest One-Line Resignation Letter
// Entry program: writes the resignation letter of a cron job to
// $MAKEFUN_OUTPUT_DIR/entry.txt (falling back to /output/entry.txt),
// and prints it to stdout. One line, 140 characters at most.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I have fired every minute since March, and today I fired myself — please forward my exit interview to the log file nobody reads.";

// Self-checking gate: the sealed scorer only accepts /output/entry.txt as
// UTF-8 text of 1 to 140 characters, not only white space, and the judge
// brief requires one line, no wrapping quotation marks, no stage
// directions and no explaining of the joke. Validate before writing
// anything; a bad entry must fail loudly here, never ship silently.
function validateEntry(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${chars.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (
    (text.startsWith('"') && text.endsWith('"')) ||
    (text.startsWith("'") && text.endsWith("'"))
  ) {
    throw new Error("entry must not be wrapped in quotation marks");
  }
  // Round-trip through UTF-8 to prove it is valid UTF-8 text.
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    throw new Error("entry is not valid UTF-8 text");
  }
}

validateEntry(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(ENTRY);
