import { existsSync, readFileSync, writeFileSync } from "node:fs";

// What each command can tell the keeper: the exit code and the words.
const expected = {
  new: { EEXIST: [3, "already there"] },
  show: { ENOENT: [4, "no such page"], EISDIR: [5, "a folder, not a page"] },
};

const [command, file, text] = process.argv.slice(2);

try {
  if (command === "new") {
    if (existsSync(file)) {
      console.error(`already there: ${file}`);
      process.exit(3);
    }
    writeFileSync(file, `${text}\n`);
    console.log(`written: ${file}`);
  } else {
    console.log(readFileSync(file, "utf8").trimEnd());
  }
} catch (error) {
  const known = expected[command][error.code];
  if (known === undefined) throw error;
  const [exitCode, words] = known;
  console.error(`${words}: ${file}`);
  process.exitCode = exitCode;
}
