// The One-Sentence Office Joke-Off entry.
// Writes one original office-life joke (exactly one sentence, 1-199 chars)
// to $MAKEFUN_OUTPUT_DIR/entry.txt as UTF-8 text.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const jokeParts: string[] = [
  "HR swore the suggestion box was emptied by an outside firm,",
  "then my manager Dana held my card up",
  "and asked why I dot my i's with hearts.",
];

const joke: string = jokeParts.join(" ");
const charCount = [...joke].length;

if (charCount < 1 || charCount > 199) {
  throw new Error(`entry length ${charCount} outside 1..199`);
}

// Gate: exactly one sentence — one terminal punctuation mark, at the end.
const terminalMarks = joke.match(/[.!?]/g) ?? [];
if (terminalMarks.length !== 1 || !/[.!?]$/.test(joke)) {
  throw new Error(`entry must be exactly one sentence, got: ${joke}`);
}
if (/\s\s|\n/.test(joke) || joke.trim() !== joke) {
  throw new Error("entry must be a single clean line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, joke, "utf8");
console.log(`wrote entry.txt (${charCount} chars) to ${outPath}`);
