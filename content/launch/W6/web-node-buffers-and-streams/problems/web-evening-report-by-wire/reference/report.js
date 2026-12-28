import { createHash } from "node:crypto";

export async function receive(wire, sentSum) {
  const pieces = [];
  for await (const piece of wire) pieces.push(piece);
  const bytes = Buffer.concat(pieces);

  const sum = createHash("sha256").update(bytes).digest("hex").slice(0, 8);
  const whole = sum === sentSum.toLowerCase();
  if (!whole || bytes.length === 0) return { sum, whole, lines: [] };

  // The last line's own end does not begin another line.
  const lines = bytes.toString("utf8").replace(/\n$/, "").split("\n");
  return { sum, whole, lines };
}
