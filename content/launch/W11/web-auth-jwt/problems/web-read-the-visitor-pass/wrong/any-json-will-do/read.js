import { privateNames } from "./private.js";

const unpack = (part) => JSON.parse(Buffer.from(part, "base64url").toString("utf8"));

/** The header and the payload of a pass, or null if the text is not a pass. */
export function readPass(text) {
  if (typeof text !== "string") return null;
  const parts = text.split(".");
  if (parts.length !== 3) return null;
  try {
    return { header: unpack(parts[0]), payload: unpack(parts[1]) };
  } catch {
    return null; // not JSON
  }
}

/** The names in the payload that should not be in a pass. */
export function privateIn(payload) {
  return Object.keys(payload).filter((name) => privateNames.includes(name));
}
