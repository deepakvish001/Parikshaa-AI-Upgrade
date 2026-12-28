export function measure(text, limit) {
  const letters = text.length;
  const bytes = text.length;
  return { letters, bytes, fits: bytes <= limit };
}

export function receive(bytes) {
  return bytes;
}
