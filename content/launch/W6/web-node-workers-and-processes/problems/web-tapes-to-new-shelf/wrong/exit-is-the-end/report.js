import { spawn } from "node:child_process";

const copier = spawn(process.execPath, ["copy-tapes.js"], { stdio: ["ignore", "pipe", "inherit"] });
const voices = new Map();

function count(line) {
  const [, what, voice] = /^(copied|skipped) \d+ (.+)$/.exec(line);
  if (!voices.has(voice)) voices.set(voice, { copied: 0, skipped: 0 });
  voices.get(voice)[what] += 1;
}

let rest = "";
copier.stdout.setEncoding("utf8");
copier.stdout.on("data", (piece) => {
  const lines = (rest + piece).split("\n");
  rest = lines.pop();
  lines.forEach(count);
});

copier.on("exit", (code, signal) => {
  if (rest !== "") count(rest);
  for (const [voice, { copied, skipped }] of voices) {
    console.log(`${voice}: ${copied} copied, ${skipped} skipped`);
  }
  if (signal !== null) console.error(`copy-tapes was killed by ${signal}`);
  else if (code !== 0) console.error(`copy-tapes ended with ${code}`);
  process.exitCode = code ?? 1;
});
