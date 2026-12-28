import { privateNames } from "./private.js";

const isObject = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
const unpack = (part) => {
  const bytes = Uint8Array.from(atob(part.replace("-", "+").replace("_", "/")), (letter) => letter.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
};

/** The header and the payload of a pass, or null if the text is not a pass. */
export function readPass(text) {
  if (typeof text !== "string") return null;
  const parts = text.split(".");
  if (parts.length !== 3) return null;
  try {
    const header = unpack(parts[0]);
    const payload = unpack(parts[1]);
    return isObject(header) && isObject(payload) ? { header, payload } : null;
  } catch {
    return null; // not JSON
  }
}

/** The names in the payload that should not be in a pass. */
export function privateIn(payload) {
  return Object.keys(payload).filter((name) => privateNames.includes(name));
}
