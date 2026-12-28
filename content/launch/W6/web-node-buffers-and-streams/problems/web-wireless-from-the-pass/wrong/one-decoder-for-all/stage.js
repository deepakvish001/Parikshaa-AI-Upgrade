import { StringDecoder } from "node:string_decoder";

const decoder = new StringDecoder("utf8");

export async function* toText(pieces) {
  for await (const piece of pieces) yield decoder.write(piece);
  yield decoder.end();
}
