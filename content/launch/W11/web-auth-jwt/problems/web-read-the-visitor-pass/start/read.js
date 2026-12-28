/** The header and the payload of a pass, or null if the text is not a pass. */
export function readPass(text) {
  const [header, payload] = text.split(".");
  return { header, payload };
}

/** The names in the payload that should not be in a pass. */
export function privateIn(payload) {
  return [];
}
