export function measure(text, limit) {
  const bytes = Buffer.byteLength(text, "utf8");
  return { letters: text.length, bytes, fits: text.length <= limit };
}

export function receive(bytes) {
  return bytes.toString("utf8");
}
