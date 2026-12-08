// The One-Sentence Office Joke-Off entry (R2 revision).
// Writes one original office-life joke (exactly one sentence, 1-199 chars)
// to $MAKEFUN_OUTPUT_DIR/entry.txt as UTF-8 text.
//
// Revision design: the incumbent (suggestion-box hearts) sits in a dense
// cluster at 65.7% judge win rate. This revision keeps the betrayal engine
// but swaps the fingerprint: a deleted draft returns printed and framed,
// and the final words add a consequence sting (the lobby frame turns a
// private draft into a public honour). Beats: deletion -> print -> frame
// -> lobby title, one concrete image landing in the last words.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const jokeParts: string[] = [
  "I deleted my draft,",
  "but my manager printed it out, put it in a frame,",
  "and now it's hanging in the lobby as the 'Employee of the Month' suggestion.",
];

const joke: string = jokeParts.join(" ");
const charCount = [...joke].length;

if (charCount < 1 || charCount > 199) {
  throw new Error(`entry length ${charCount} outside 1..199`);
}

// Gate: exactly one sentence — one terminal punctuation mark, at the end.
// The frame title uses single quotes, so no stray terminal marks sneak in.
const terminalMarks = joke.match(/[.!?]/g) ?? [];
if (terminalMarks.length !== 1 || !/[.!?]$/.test(joke)) {
  throw new Error(`entry must be exactly one sentence, got: ${joke}`);
}
if (/\s\s|\n/.test(joke) || joke.trim() !== joke) {
  throw new Error("entry must be a single clean line");
}
// Beat check: the punch must land in the last words, not trail off.
const lastWords = joke.split(" ").slice(-4).join(" ");
if (!/suggestion\.$/.test(lastWords)) {
  throw new Error(`punchline drifted from the final words: ${lastWords}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), joke + "\n", "utf8");
console.log(`wrote entry.txt (${charCount} chars)`);
