export function measure(text, limit) {
  const bytes = Buffer.byteLength(text, "utf8");
  return { letters: text.length, bytes, fits: bytes <= limit };
}

export function receive(bytes) {
  return String.fromCharCode(...bytes);
}
