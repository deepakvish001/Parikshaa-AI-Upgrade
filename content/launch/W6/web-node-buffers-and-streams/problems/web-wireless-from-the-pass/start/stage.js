export async function* toText(pieces) {
  for await (const piece of pieces) {
    yield piece.toString("utf8");
  }
}
