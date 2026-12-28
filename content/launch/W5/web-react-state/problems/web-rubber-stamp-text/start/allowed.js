// What may stand on a stamp: a to z, digits and spaces, 12 characters at most.
// keepAllowed("Ravi@Tea") gives "RaviTea".
export function keepAllowed(text) {
  return text.replace(/[^a-z0-9 ]/gi, "").slice(0, 12);
}
