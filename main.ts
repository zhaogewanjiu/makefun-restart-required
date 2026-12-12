// The honest update popup, v2: shorter, meaner, and it names exactly what you lose.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Restart required to update. We'll restore all 40 tabs except the one where you just finished typing your parking ticket appeal.";

function place(destination: string): void {
  writeFileSync(destination, line + "\n", "utf8");
}

try {
  mkdirSync("/output", { recursive: true });
  place("/output/entry.txt");
} catch {
  place("./entry.txt");
}
