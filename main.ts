// Revision after review: cactus ending kept, line reads as a real text.
// Entry: houseplant's one-line complaint after a week unwatered.
// Voice choice: brittle dignity turning into a legal farewell.
// Day 7 opens with the exact neglect count from the brief, so the
// line is on subject before the first joke even lands.
// Named the dust, married the windowsill: two escalating life
// events the plant had time for while waiting to be watered.
// Leaving everything to the cactus is the will-reading twist,
// and the cactus is the one roommate who thrived on neglect.
// The semicolon-free colon keeps it reading like a real text
// message, tight enough to land its laugh in a single shot.
// Eight candidates were pairwise-judged in candidates.md; the
// fake-plant variant was close but this ending was sharper.
// Title is the sentence itself, matching the short-hook board pattern.
// Length is guarded in code so an over-cap edit fails loudly.
// Output goes to /output/entry.txt with a trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "Day 7 without water: I've named the dust, married the windowsill, and I'm leaving everything to the cactus.";
const CAP = 200;

if ([...text].length > CAP) {
  throw new Error(`entry too long: ${[...text].length}/${CAP}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${[...text].length}/${CAP} ${text}`);
