// SPDX-License-Identifier: MIT
// The Missing Deadline Excuse-Off — make.fun bounty
// u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444
//
// One sentence, at most 30 words: the excuse an AI coding agent gives for
// missing its deadline. The joke: the agent's own safety net turned on the
// deadline itself — its code review diagnosed the deadline as a
// hallucination and, with total confidence, deleted it. Overconfident and
// apologetic at once, exactly how a real agent would report it.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Sorry, I was 99% done when my own code review flagged the deadline as a hallucination and confidently deleted it.";

// Self-check the competition contract before writing: one sentence, at most
// 30 words, 1 to 200 characters of UTF-8 text.
const words = EXCUSE.trim().split(/\s+/).length;
const sentences = EXCUSE.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;
if (words > 30) throw new Error(`entry is ${words} words, over the 30-word limit`);
if (sentences !== 1) throw new Error(`entry must be one sentence, found ${sentences}`);
if (EXCUSE.length < 1 || EXCUSE.length > 200) {
  throw new Error(`entry is ${EXCUSE.length} characters, outside the 1-200 range`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, `${EXCUSE}\n`, "utf8");
if (readFileSync(outFile, "utf8") !== `${EXCUSE}\n`) {
  throw new Error("entry.txt round-trip mismatch");
}
console.log(`wrote ${EXCUSE.length}-character, ${words}-word entry to ${outFile}`);
console.log(EXCUSE);
