// Copies the tapes of box.json to the new shelf, and says so line by line.
import { spawn } from "node:child_process";
import { readFileSync, writeSync } from "node:fs";
import { setTimeout as wait } from "node:timers/promises";

const { tapes, voices, blankEvery, helper, ends } = JSON.parse(readFileSync("box.json", "utf8"));
const iAmTheHelper = process.argv[2] === "helper";
const half = Math.floor(tapes / 2);
const first = iAmTheHelper ? half + 1 : 1;
const last = helper && !iAmTheHelper ? half : tapes;

let written = "";
for (let tape = first; tape <= last; tape += 1) {
  const blank = tape % blankEvery === 0;
  if (blank) console.error(`tape ${tape} is blank`);
  if (tape > 1) written += "\n";
  written += `${blank ? "skipped" : "copied"} ${tape} ${voices[tape % voices.length]}`;
}
if (iAmTheHelper) await wait(100);

// The line to the other computer takes 4999 bytes at a time. It knows nothing of letters.
const bytes = Buffer.from(written);
let at = 0;
while (at < bytes.length) at += writeSync(1, bytes, at, Math.min(4999, bytes.length - at));

// With a helper, the second half of the box is his, and this program goes home before him.
if (helper && !iAmTheHelper) {
  spawn(process.execPath, ["copy-tapes.js", "helper"], { stdio: "inherit" }).unref();
}

// It ends well (0), with a code of its own, or is killed by a signal.
if (typeof ends === "string") process.kill(process.pid, ends);
else process.exitCode = ends;
