import { existsSync, readFileSync, writeFileSync } from "node:fs";

const FILE = "repairs.json";
const USAGE = `Usage: repairs <command>

  add <title> --by <name> [--urgent]   a torn book comes in
  list [--all]                         what is still to be mended
  done <id>                            a book is mended
  --help                               show this help`;

function load() {
  if (!existsSync(FILE)) return { nextId: 1, repairs: [] };
  return JSON.parse(readFileSync(FILE, "utf8"));
}

function save(data) {
  writeFileSync(FILE, `${JSON.stringify(data, null, 2)}\n`);
}

const [command, ...words] = process.argv.slice(2);

if (command === "list") {
  for (const repair of load().repairs) {
    console.log(`${repair.id} ${repair.title} (${repair.by})`);
  }
} else {
  // add, done, the options and the wrong calls are yours.
  console.log(USAGE);
}
