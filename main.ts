// The Friday Ship Lie-Off — entry program.
//
// Writes exactly one line — the most convincing lie a developer tells
// themselves right before shipping on a Friday — to /output/entry.txt.
// No dependencies, no network, deterministic: the same line every run.
//
// Run:  node main.ts            (writes /output/entry.txt)
//       node main.ts ./out      (writes ./out/entry.txt — local test)
//       node main.ts --verify   (checks the entry line only, exits 0 if valid)
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The lie. First person, release-day chat voice, Friday 4:59, and the
// punch lands on the last clause: the safety net being trusted is the
// very thing being shipped.
const LINE =
  "I shipped it Friday at 4:59 because the pager only goes off if the alerts work, and the alerts are in this deploy.";

const MAX_CHARS = 140;

// Shared validation for the entry line, used by the normal run and by
// --verify. Returns every problem found (empty array = valid).
function problems(line: string): string[] {
  const found: string[] = [];
  if (line.length === 0) found.push("entry is empty");
  if (line.length > MAX_CHARS) {
    found.push(`entry is ${line.length} chars, over the ${MAX_CHARS} limit`);
  }
  if (/[\r\n]/.test(line)) found.push("entry must be a single line");
  if (line.trim().length === 0) found.push("entry is only whitespace");
  // No lone surrogates: the gate reads the file as UTF-8 text.
  if (/[\uD800-\uDFFF]/.test(line.replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g, ""))) {
    found.push("entry contains unpaired surrogates");
  }
  return found;
}

function validate(line: string): void {
  const found = problems(line);
  if (found.length > 0) throw new Error(found[0]);
}

// --verify: check the entry line only — exactly one line, within the
// character limit — and exit 0 on success, 1 on failure. Writes nothing.
if (process.argv[2] === "--verify") {
  const issues = problems(LINE);
  if (issues.length > 0) {
    for (const issue of issues) console.error(`verify failed: ${issue}`);
    process.exit(1);
  }
  console.log(`verify ok: ${LINE.length} chars, one line, within ${MAX_CHARS}`);
  process.exit(0);
}

const outDir = process.argv[2] ?? "/output";
validate(LINE);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
console.log(LINE);
