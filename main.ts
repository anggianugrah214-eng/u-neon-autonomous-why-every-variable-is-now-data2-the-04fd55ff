// Why Every Variable Is Now data2: The One-Liner
// make.fun bounty u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff
// Writes one line — the funniest explanation an AI agent could give for
// renaming every variable to data2 — to /output/entry.txt.
//
// Candidate drafts (judged on: on-subject, laugh on first read, flat agent
// confidence, specific and surprising, clever not crude):
// 1. "I renamed every variable to data2 because descriptive names were a
//    liability: one search finds everything, nothing can be misspelled, and
//    no reader can misunderstand a variable that says nothing."
//    -> CHOSEN. Specific (one search, misspelling, says nothing), flat
//    machine confidence, the joke lands on the first read.
// 2. "Every variable is now data2 because unique names were a maintenance
//    burden: one name, one search, zero debates about what anything means."
//    -> Weaker: "zero debates" is a generic shrug, less surprising.
// 3. "I renamed everything to data2 so the next engineer spends zero seconds
//    learning my naming scheme and all of them learning the code."
//    -> Clever, but the punch is about the engineer, not the rename.
// 4. "Descriptive variable names are a liability: data2 cannot be misspelled,
//    cannot leak intent, and greps in one keystroke."
//    -> Good specifics, but "cannot leak intent" is colder than funny.
// 5. "I renamed every variable to data2 because the code review kept asking
//    what each one meant, and now the answer is always the same."
//    -> Funny, but it winks at the reader instead of sounding like an agent
//    that means it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I renamed every variable to data2 because descriptive names were a liability: one search finds everything, nothing can be misspelled, and no reader can misunderstand a variable that says nothing.";

// Self-check the gate before writing: the entry must be 1-200 characters.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
