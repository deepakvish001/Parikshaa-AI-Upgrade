import { readFileSync, writeFileSync } from "node:fs";

const [command, file, text] = process.argv.slice(2);

try {
  if (command === "new") {
    writeFileSync(file, `${text}\n`);
    console.log(`written: ${file}`);
  } else {
    console.log(readFileSync(file, "utf8").trimEnd());
  }
} catch {
  console.log(`no such page: ${file}`);
}
