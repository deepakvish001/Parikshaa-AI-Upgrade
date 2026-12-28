import { readFileSync } from "node:fs";
import { setImmediate as turn } from "node:timers/promises";

// Gives the report's bytes piece by piece. The next piece is sent only when it is asked for.
// `diesAfter` is the number of bytes after which the line goes dead.
export async function* wireless(file, size, diesAfter, tell) {
  const bytes = readFileSync(file).subarray(0, diesAfter);
  for (let at = 0; at < bytes.length; at += size) {
    await turn();
    const piece = bytes.subarray(at, at + size);
    tell(`piece ${piece.toString("hex")}`);
    yield piece;
  }
  tell("line closed");
}
