export async function* toText(pieces) {
  let held = Buffer.alloc(0);
  for await (const piece of pieces) {
    const bytes = Buffer.concat([held, piece]);
    // Only a letter's very first byte is held back.
    const cut = bytes.at(-1) >= 0xc0 ? bytes.length - 1 : bytes.length;
    held = bytes.subarray(cut);
    yield bytes.subarray(0, cut).toString("utf8");
  }
  if (held.length > 0) yield held.toString("utf8");
}
