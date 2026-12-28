import { readFileSync, writeFileSync } from "node:fs";

// The exit code and the words for each error.
const expected = {
  EEXIST: [3, "already there"],
  ENOENT: [4, "no such page"],
  EISDIR: [5, "a folder, not a page"],
};

const [command, file, text] = process.argv.slice(2);

try {
  if (command === "new") {
    writeFileSync(file, `${text}\n`, { flag: "wx" });
    console.log(`written: ${file}`);
  } else {
    console.log(readFileSync(file, "utf8").trimEnd());
  }
} catch (error) {
  const known = expected[error.code];
  if (known === undefined) throw error;
  const [exitCode, words] = known;
  console.error(`${words}: ${file}`);
  process.exitCode = exitCode;
}
