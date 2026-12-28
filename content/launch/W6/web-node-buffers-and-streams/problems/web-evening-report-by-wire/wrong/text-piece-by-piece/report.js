import { createHash } from "node:crypto";

export async function receive(wire, sentSum) {
  const hash = createHash("sha256");
  let text = "";
  for await (const piece of wire) {
    hash.update(piece);
    text += piece;
  }
  const sum = hash.digest("hex").slice(0, 8);
  const whole = sum === sentSum.toLowerCase();
  if (!whole || text === "") return { sum, whole, lines: [] };
  return { sum, whole, lines: text.replace(/\n$/, "").split("\n") };
}
