// The One-Sentence Office Joke-Off entry (R2 revision, v7-smiley).
// Writes one original office-life joke (exactly one sentence, 1-199 chars)
// to $MAKEFUN_OUTPUT_DIR/entry.txt as UTF-8 text.
//
// Revision design: the incumbent (suggestion-box hearts) sits in a dense
// cluster at 65.7% judge win rate and beat every challenger that reused a
// stock tell. v7 keeps the proven engine — promise, breach, and a punchline
// where the funny detail IS the reveal — with a fresher fingerprint:
// smiley faces with eyebrows. The detail identifies the writer, implies the
// anonymous feedback was seething all along, and lands in the last words.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const jokeParts: string[] = [
  "The feedback form promised no names,",
  "then Marcus pinned my sticky note up",
  "and asked why my smiley faces all have eyebrows.",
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
// Beat check: the fingerprint detail must land in the final words.
const lastWords = joke.split(" ").slice(-5).join(" ");
if (!/eyebrows\.$/.test(lastWords)) {
  throw new Error(`punchline drifted from the final words: ${lastWords}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), joke + "\n", "utf8");
console.log(`wrote entry.txt (${charCount} chars)`);
