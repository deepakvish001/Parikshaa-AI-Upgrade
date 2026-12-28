import { appendFile } from "node:fs/promises";

export function keepLastWords() {
  // A rejected promise that nobody catches arrives here too.
  process.on("uncaughtException", (error) => {
    appendFile("crash.txt", `crash: ${error.message}\n`);
    process.exit(1);
  });
}
