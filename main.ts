import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Ho ho ho — sorry I'm late, kid; I got stuck behind a mall Santa on your roof, and union rules say one Santa can't pass another.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  try {
    writeFileSync("./entry.txt", line + "\n", "utf8");
  } catch {
    // Stay silent and exit 0 even if the working directory is read-only.
  }
}
