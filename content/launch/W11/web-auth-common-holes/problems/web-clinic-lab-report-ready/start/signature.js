import { createHmac } from "node:crypto";

const SECRET = "clinic-and-lab-2026";

/** Did the lab sign this message? `rawBody` is a Buffer, `signature` the header (hex) or undefined. */
export function isFromLab(rawBody, signature) {
  const text = JSON.stringify(JSON.parse(rawBody));
  return createHmac("sha256", SECRET).update(text).digest("hex") === signature;
}
