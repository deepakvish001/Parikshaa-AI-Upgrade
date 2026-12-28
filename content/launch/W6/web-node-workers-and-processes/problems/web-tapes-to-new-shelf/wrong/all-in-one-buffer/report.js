import { execFile } from "node:child_process";

const voices = new Map();

execFile(process.execPath, ["copy-tapes.js"], (error, stdout, stderr) => {
  process.stderr.write(stderr);
  for (const line of stdout.split("\n")) {
    const found = /^(copied|skipped) \d+ (.+)$/.exec(line);
    if (found === null) continue;
    const [, what, voice] = found;
    if (!voices.has(voice)) voices.set(voice, { copied: 0, skipped: 0 });
    voices.get(voice)[what] += 1;
  }
  for (const [voice, { copied, skipped }] of voices) {
    console.log(`${voice}: ${copied} copied, ${skipped} skipped`);
  }
  if (error?.signal) console.error(`copy-tapes was killed by ${error.signal}`);
  else if (error) console.error(`copy-tapes ended with ${error.code}`);
  process.exitCode = error ? (error.code ?? 1) : 0;
});
