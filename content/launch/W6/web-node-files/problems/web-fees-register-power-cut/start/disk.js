import { readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const place = (name) => join(import.meta.dirname, "office", name);

// "cut 2" at the end of the command: the power goes in the second step.
const word = process.argv.indexOf("cut");
const cutAt = word === -1 ? 0 : Number(process.argv[word + 1]);
let steps = 0;

function powerGoes() {
  steps += 1;
  return steps === cutAt;
}

function end() {
  console.error("Power cut");
  process.exit(1);
}

export function read(name) {
  return readFileSync(place(name), "utf8");
}

export function names() {
  return readdirSync(place("")).sort();
}

export function write(name, text) {
  if (powerGoes()) {
    writeFileSync(place(name), text.slice(0, text.length / 2));
    end();
  }
  writeFileSync(place(name), text);
}

export function rename(from, to) {
  if (powerGoes()) end();
  renameSync(place(from), place(to));
}

export function remove(name) {
  if (powerGoes()) end();
  rmSync(place(name), { force: true });
}
