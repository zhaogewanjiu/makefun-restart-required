// The honest update popup: it promises your tabs back, and keeps the promise in the worst possible way.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "We'll reopen all 40 tabs. Your 900-word appeal of a $35 parking ticket will reopen as \u201cSelect a violation.\u201d";

function place(destination: string): void {
  writeFileSync(destination, line + "\n", "utf8");
}

try {
  mkdirSync("/output", { recursive: true });
  place("/output/entry.txt");
} catch {
  place("./entry.txt");
}
