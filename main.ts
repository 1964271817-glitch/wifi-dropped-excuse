// Choice: the router doesn't plead technical failure — it confesses to an
// affair with the neighbour's microwave (the classic 2.4 GHz interferer).
// The betrayal twist lands instantly, and "never asks why I'm blinking"
// gives the blinking lights an emotional motive.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I didn't lose signal — I left you for the neighbour's microwave. He buzzes on my frequency, warms things up, and never asks why I'm blinking.";

if (line.length < 1 || line.length > 200) {
  throw new Error(`Entry must be 1-200 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
