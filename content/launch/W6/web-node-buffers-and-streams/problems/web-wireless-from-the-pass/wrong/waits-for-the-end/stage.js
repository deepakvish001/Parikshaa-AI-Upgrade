export async function* toText(pieces) {
  const all = [];
  for await (const piece of pieces) all.push(piece);
  yield Buffer.concat(all).toString("utf8");
}
