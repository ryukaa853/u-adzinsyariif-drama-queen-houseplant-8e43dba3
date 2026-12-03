// Drama Queen Houseplant — entry program.
// Writes one line (at most 140 characters) to /output/entry.txt:
// the most dramatic, funniest line a neglected houseplant could say,
// in the plant's own voice.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Day 47 without water. I've started photosynthesizing pure spite — water me, or I tell the other plants everything.";

// The sealed scorer only accepts 1–140 characters of non-whitespace
// text on exactly one line. Validate before writing so a bad line
// fails loudly here instead of silently scoring 0.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(
      `entry line must be 1-140 characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be whitespace only");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be exactly one line (no newline)");
  }
}

validateLine(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
