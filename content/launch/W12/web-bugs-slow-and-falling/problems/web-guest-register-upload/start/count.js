export function countGuests(text) {
  const lines = text.split("\n").map((line) => line.trim()).filter((line) => line !== "");
  const abroad = lines.filter((line) => !line.endsWith("|India"));
  return { guests: lines.length, abroad: abroad.length };
}
