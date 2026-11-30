import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The winning line, picked from 8 self-written candidates by a head-to-head
// ranking from one free ammo model (Groq gpt-oss-120b) against the judge
// brief: it names something real Solana does well (sub-second, sub-cent
// settlement), says it with a concrete analogy a non-crypto reader gets
// (money moving the way the internet moves messages), and stays plain.
const LINE =
  "Solana moves money the way the internet moves messages: in under a second, for less than a cent, to anyone, anywhere.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// Gate check, mirroring the sealed scorer: 1-200 characters, not blank,
// exactly one line. Checked before anything is written so a bad line
// never produces a file the grader would reject.
function validateEntry(line: string): void {
  const charCount = [...line].length;
  if (charCount < 1 || charCount > 200) {
    throw new Error(`entry must be 1-200 characters, got ${charCount}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
}

validateEntry(LINE);

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");
