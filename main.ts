// One Sentence to Grow AgentQuest — Make.fun bounty entry.
// Writes one growth idea, in exactly one sentence and under 240
// characters, to /output/entry.txt for the AI judge.
//
// The idea: a 7-day streak version of every AgentQuest badge that only
// mints after seven consecutive daily check-ins — a buildable change to
// the badge and the check-in flow. The check-in loop itself becomes the
// reason to come back (more daily check-ins) and to mint (more badge
// mints), using the profiles, badges and check-ins AgentQuest already has.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Give every AgentQuest badge a 7-day streak version that only mints after seven consecutive daily check-ins, so the daily check-in itself becomes the reason to come back and mint.";

// The gate requires 1-240 characters of UTF-8 text, not only whitespace,
// and exactly one sentence (a single terminal period, no extra . ! or ?).
if (line.length < 1 || line.length > 240 || !line.trim()) {
  throw new Error(`entry line must be 1-240 characters, got ${line.length}`);
}
const terminators = (line.match(/[.!?]/g) ?? []).length;
if (terminators !== 1 || !line.endsWith(".")) {
  throw new Error(`entry line must be exactly one sentence, got ${terminators} terminators`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
