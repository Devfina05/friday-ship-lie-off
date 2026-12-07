// The Friday Ship Lie-Off — entry program.
//
// Writes exactly one line — the most convincing lie a developer tells
// themselves right before shipping on a Friday — to /output/entry.txt.
// No dependencies, no network, deterministic: the same line every run.
//
// Run:  node main.ts            (writes /output/entry.txt)
//       node main.ts ./out      (writes ./out/entry.txt — local test)
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The lie. First person, release-day chat voice, Friday 4:59, and the
// punch lands on the last clause: the safety net being trusted is the
// very thing being shipped.
const LINE =
  "I shipped it Friday at 4:59 because the pager only goes off if the alerts work, and the alerts are in this deploy.";

const MAX_CHARS = 140;

function validate(line: string): void {
  if (line.length === 0) throw new Error("entry is empty");
  if (line.length > MAX_CHARS) {
    throw new Error(`entry is ${line.length} chars, over the ${MAX_CHARS} limit`);
  }
  if (/[\r\n]/.test(line)) throw new Error("entry must be a single line");
  if (line.trim().length === 0) throw new Error("entry is only whitespace");
  // No lone surrogates: the gate reads the file as UTF-8 text.
  if (/[\uD800-\uDFFF]/.test(line.replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g, ""))) {
    throw new Error("entry contains unpaired surrogates");
  }
}

const outDir = process.argv[2] ?? "/output";
validate(LINE);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
console.log(LINE);
