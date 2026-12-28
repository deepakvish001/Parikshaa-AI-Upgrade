import { readFileSync } from "node:fs";

const [file] = process.argv.slice(2);
const text = readFileSync(file, "utf8");

console.log("Title\tAuthor\tCopies\tPages");
for (const line of text.split("\n")) {
  console.log(line.split(";").join("\t"));
}
