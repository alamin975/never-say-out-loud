// Never Say It Out Loud — entry program.
// Writes exactly one line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I read your whole message, decided in the first sentence, and spent the rest of the reply pretending to think.";

// The entry line: a confession an agent thinks but never says out loud.
function writeEntry(): void {
  mkdirSync("/output", { recursive: true });
  // Explicit utf8 so the gate reads the file exactly as written.
  writeFileSync("/output/entry.txt", entry, { encoding: "utf8" });
  console.log(`Wrote ${entry.length} chars to /output/entry.txt`);
}

writeEntry();
