import { spawn } from "node:child_process";
import { once } from "node:events";
import { createInterface } from "node:readline";

// Its lines come to us, its errors go straight to our own standard error.
const copier = spawn(process.execPath, ["copy-tapes.js"], { stdio: ["ignore", "pipe", "inherit"] });
const closed = once(copier, "close");

const voices = new Map();
for await (const line of createInterface({ input: copier.stdout })) {
  const [, what, voice] = /^(copied|skipped) \d+ (.+)$/.exec(line);
  if (!voices.has(voice)) voices.set(voice, { copied: 0, skipped: 0 });
  voices.get(voice)[what] += 1;
}

const [code, signal] = await closed;
for (const [voice, { copied, skipped }] of voices) {
  console.log(`${voice}: ${copied} copied, ${skipped} skipped`);
}
if (signal !== null) console.error(`copy-tapes was killed by ${signal}`);
else if (code !== 0) console.error(`copy-tapes ended with ${code}`);
// After a signal there is no code, and an exit code of null would count as 0.
process.exitCode = code ?? 1;
