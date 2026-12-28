import { appendFileSync } from "node:fs";

export function keepLastWords() {
  // A rejected promise that nobody catches arrives here too.
  process.on("uncaughtException", (error) => {
    appendFileSync("crash.txt", `crash: ${error.message}\n`);
    process.exit(1);
  });
}
