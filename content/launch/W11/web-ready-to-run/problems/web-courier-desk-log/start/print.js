import { writeFileSync } from "node:fs";

const lines = [];

// Prints one line of the log. The checks read the same lines as a list, from log-lines.json.
export function print(line) {
  process.stdout.write(`${line}\n`);
  lines.push(read(String(line)));
  writeFileSync("log-lines.json", JSON.stringify(lines));
}

function read(line) {
  if (line.includes("\n")) return { notOneLine: line };
  try {
    return JSON.parse(line);
  } catch {
    return { notJson: line };
  }
}
