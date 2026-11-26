// The Worst Line an AI Could Say
// Writes a single pickup line — the worst one an AI could plausibly deliver —
// to /output/entry.txt. The line must be 1-140 characters, UTF-8, non-blank,
// and a single line; anything else is a bug, so we check and throw.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Revised line: the machine ran the numbers, lost 9,999 times out of 10,000,
// and walked up anyway. The badness is the joke — the punchline is the
// anticlimax ("Hi.") after all that computation. Flat, over-helpful,
// faintly ominous, and the kind of line a reader repeats to a friend.
const LINE =
  "Hello. I ran 10,000 simulations of us meeting. In 9,999 of them, you " +
  "walked away. This is the other one. Hi.";

function main(): void {
  // Self-checks: the gate requires 1-140 characters, non-whitespace, one line.
  const chars = [...LINE].length;
  if (LINE.trim().length === 0) {
    throw new Error("entry line must not be blank");
  }
  if (chars < 1 || chars > 140) {
    throw new Error(`entry line must be 1-140 characters, got ${chars}`);
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry line must be a single line");
  }

  const outPath = "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, LINE, "utf8");
  console.log(`wrote ${chars} characters to ${outPath}`);
}

main();
