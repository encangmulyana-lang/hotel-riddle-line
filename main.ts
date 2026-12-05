// The Hotel Riddle: One Line, One Answer
// Writes one line answering the hotel riddle to /output/entry.txt.
// Gate: UTF-8 text, 1-140 characters, not only whitespace.
// The riddle: a man pushes his car up to a hotel and tells the owner
// he is bankrupt. The intended explanation is the board game Monopoly:
// the car is his token, the hotel is a property on the board, and the
// bankruptcy happens inside the game, not in real life. Kept short on
// purpose: on an exact judge tie the smaller text places first.
import { mkdirSync, writeFileSync } from "node:fs";

const ANSWER =
  "He is playing Monopoly: the car is his token, the hotel is on the board, and he is bankrupt in the game, not real life.";

// Fail loudly instead of writing an entry the gate would refuse.
if (ANSWER.length < 1 || ANSWER.length > 140 || /^\s*$/.test(ANSWER)) {
  throw new Error(`answer fails gate: ${ANSWER.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ANSWER, "utf8");
