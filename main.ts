// Choice: the router doesn't plead technical failure — it confesses to an
// affair with the neighbour's microwave (the classic 2.4 GHz interferer).
// Second iteration: "drop you" mirrors the bounty's own verb, and "gets me
// hot in 30 seconds" is the microwave-specific punch the first cut's vaguer
// "warms things up" was reaching for. "Never asks why I'm blinking" still
// gives the blinking lights an emotional motive.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I didn't drop you — I left you for the neighbour's microwave. He buzzes on my frequency, gets me hot in 30 seconds, and never asks why I'm blinking.";

// The bounty wants exactly one line of 1-200 characters. Guard all three
// failure modes, not just length: a stray newline would silently turn the
// entry into two lines, and leading/trailing whitespace would waste the
// character budget on invisible padding.
function validateEntry(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`Entry must be 1-200 characters, got ${text.length}`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("Entry must be a single line, got a line break");
  }
  if (text !== text.trim()) {
    throw new Error("Entry must not have leading or trailing whitespace");
  }
}

validateEntry(line);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
