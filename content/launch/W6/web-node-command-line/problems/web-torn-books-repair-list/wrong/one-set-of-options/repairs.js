#!/usr/bin/env node
import { readFileSync, writeFileSync } from "node:fs";
import { parseArgs } from "node:util";

const FILE = "repairs.json";
const USAGE = `Usage: repairs <command>

  add <title> --by <name> [--urgent]   a torn book comes in
  list [--all]                         what is still to be mended
  done <id>                            a book is mended
  --help                               show this help`;

const FAILED = 1;
const WRONG_CALL = 2;

function stop(code, message) {
  console.error(`repairs: ${message}`);
  process.exit(code);
}

function load() {
  let text;
  try {
    text = readFileSync(FILE, "utf8");
  } catch (error) {
    // Only "there is no file yet" means an empty list.
    if (error.code === "ENOENT") return { nextId: 1, repairs: [] };
    stop(FAILED, `cannot read ${FILE}`);
  }
  try {
    return JSON.parse(text);
  } catch {
    stop(FAILED, `${FILE} is not JSON, nothing was changed`);
  }
}

function save(data) {
  writeFileSync(FILE, `${JSON.stringify(data, null, 2)}\n`);
}

function add({ by, urgent }, [title]) {
  if (by === undefined) stop(WRONG_CALL, "add needs --by <name>");
  const data = load();
  const id = data.nextId;
  data.nextId += 1;
  data.repairs.push({ id, title, by, urgent, done: false });
  save(data);
  console.log(`Added ${id}: ${title}`);
}

function list({ all }) {
  for (const repair of load().repairs) {
    if (repair.done && !all) continue;
    const marks = (repair.urgent ? " URGENT" : "") + (repair.done ? " done" : "");
    console.log(`${repair.id} ${repair.title} (${repair.by})${marks}`);
  }
}

function done(values, [word]) {
  if (!/^\d+$/.test(word)) stop(WRONG_CALL, `"${word}" is not an id`);
  const data = load();
  const repair = data.repairs.find((one) => one.id === Number(word));
  if (repair === undefined) stop(FAILED, `there is no repair ${word}`);
  if (repair.done) stop(FAILED, `repair ${word} was done before`);
  repair.done = true;
  save(data);
  console.log(`Done ${repair.id}: ${repair.title}`);
}

const flag = { type: "boolean", default: false };
const COMMANDS = {
  add: { run: add, options: { by: { type: "string" }, urgent: flag }, words: 1 },
  list: { run: list, options: { by: { type: "string" }, urgent: flag, all: flag }, words: 0 },
  done: { run: done, options: {}, words: 1 },
};

const [name, ...rest] = process.argv.slice(2);
if (name === "--help") {
  console.log(USAGE);
  process.exit(0);
}
if (name === undefined) stop(WRONG_CALL, "a command is missing, see --help");
if (!Object.hasOwn(COMMANDS, name)) stop(WRONG_CALL, `no command ${name}, see --help`);

const command = COMMANDS[name];
let read;
try {
  read = parseArgs({ args: rest, options: command.options, allowPositionals: true });
} catch (error) {
  stop(WRONG_CALL, error.message.split("\n")[0]);
}
if (read.positionals.length !== command.words) {
  stop(WRONG_CALL, `${name} takes ${command.words} word(s), see --help`);
}
command.run(read.values, read.positionals);
