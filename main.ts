// noodle-genius-upgrade — writes one instant-noodle upgrade sentence to
// /output/entry.txt.
//
// The single upgrade is a spoonful of chili crisp: one jarred condiment a
// home cook can actually keep on hand, bringing fragrant red oil, crunchy
// garlic and tingling heat in one move instead of a list of additions. The
// crunch against springy strands and the Sichuan noodle-bar payoff carry
// the deliciousness and vivid-detail criteria in one sentence.
//
// Node 22.18+ runs this file as-is (type stripping). Standard library only,
// no network, no environment reads, fully deterministic.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Spoon sizzling chili crisp over the steaming noodles so fragrant red oil, " +
  "crunchy garlic and tingling heat gloss every springy strand like a " +
  "Sichuan noodle bar served it.";

const OUTPUT_PATH = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 180;

function main(): void {
  if (LINE.length < MIN_CHARS || LINE.length > MAX_CHARS) {
    throw new Error(
      `line is ${LINE.length} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate`,
    );
  }
  if (LINE.trim().length === 0) {
    throw new Error("line is only whitespace");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, "utf8");
}

main();
