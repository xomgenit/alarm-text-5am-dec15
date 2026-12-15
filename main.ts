// The 5 A.M. Alarm Clock Text-Off
// One line, sent by the appliance that enjoys its job a little too much.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// The chosen text: past-you booked the betrayal at 11 p.m.,
// went to sleep innocent, and left the clock to enjoy delivering it.
const LINE =
  "good morning. your 11 p.m. self scheduled this betrayal, went to sleep innocent, and left me to enjoy it.";

function validate(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${line.length}`);
  }
  if (line.includes("\n")) {
    throw new Error("entry must be exactly one line");
  }
  if (!line.endsWith(".")) {
    throw new Error("entry must end with a period");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
}

function main(): void {
  validate(LINE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, "utf-8");
  console.log(`wrote ${LINE.length} characters to ${OUTPUT_PATH}`);
}

main();
