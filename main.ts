// One Word for the Boss — make.fun entry (program/v1, Node 22, stdlib-only).
//
// The whole entry is one word: the boss who turns everything into a meeting.
// A two-line email becomes a 30-minute standup. A yes-or-no question becomes
// a calendar invite with a "quick sync" in the title. The word lands on its
// own, in a kitchen, a warehouse or an office, because every worker has met
// this boss: the one who meetingizes.
import { writeFileSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// The entry: one word, no spaces, no sentence, no explanation.
const WORD = "Meetingizer";

// Gate check, mirroring the sealed scorer: entry.txt must be UTF-8 text of
// 1 to 30 characters, a single word with no whitespace. Fail loudly here
// instead of shipping an entry that scores 0 before the judge sees it.
if (!/^\S{1,30}$/.test(WORD)) {
  throw new Error(`entry word must be a single word of 1-30 characters, got: ${JSON.stringify(WORD)}`);
}

// Repo dir resolved from this script's location, never from process.cwd(),
// so the program behaves the same no matter where it is invoked from.
// It is used as a guard below: the output dir must never be the repo itself,
// so a misconfigured MAKEFUN_OUTPUT_DIR cannot pollute the entry repo.
const repoDir = resolve(dirname(fileURLToPath(import.meta.url)));

const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
if (outputDir === repoDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR must not be the repo directory itself");
}
writeFileSync(join(outputDir, "entry.txt"), WORD, "utf8");
