import { createHash } from "node:crypto";

export async function receive(wire, sentSum) {
  const pieces = [];
  let sum = createHash("sha256").digest("hex").slice(0, 8);
  for await (const piece of wire) {
    pieces.push(piece);
    sum = createHash("sha256").update(piece).digest("hex").slice(0, 8);
  }
  const whole = sum === sentSum.toLowerCase();
  const bytes = Buffer.concat(pieces);
  if (!whole || bytes.length === 0) return { sum, whole, lines: [] };
  return { sum, whole, lines: bytes.toString("utf8").replace(/\n$/, "").split("\n") };
}
