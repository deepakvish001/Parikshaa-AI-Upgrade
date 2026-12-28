import { StringDecoder } from "node:string_decoder";

export async function* toText(pieces) {
  // Keeps the bytes of a letter that is not whole yet. One for each report.
  const decoder = new StringDecoder("utf8");
  for await (const piece of pieces) {
    const text = decoder.write(piece);
    if (text !== "") yield text;
  }
  const rest = decoder.end();
  if (rest !== "") yield rest;
}
