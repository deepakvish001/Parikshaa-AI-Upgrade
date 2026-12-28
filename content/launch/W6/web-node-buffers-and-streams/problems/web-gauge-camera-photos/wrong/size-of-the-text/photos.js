const MARKS = [
  ["png", "89504e470d0a1a0a"],
  ["jpeg", "ffd8ff"],
  ["pdf", "255044462d"],
  ["gzip", "1f8b"],
];

export function look(photo) {
  const bytes = Buffer.from(photo.data, "base64");
  const start = bytes.toString("hex", 0, 8);
  const found = MARKS.find(([, mark]) => start.startsWith(mark));
  return { kind: found ? found[0] : "unknown", size: photo.data.length, start: start.slice(0, 8) };
}

export function packCaption(text) {
  return Buffer.from(text, "utf8").toString("base64");
}
