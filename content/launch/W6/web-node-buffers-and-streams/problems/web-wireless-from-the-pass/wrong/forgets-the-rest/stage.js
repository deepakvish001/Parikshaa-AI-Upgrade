import { StringDecoder } from "node:string_decoder";

export async function* toText(pieces) {
  const decoder = new StringDecoder("utf8");
  for await (const piece of pieces) yield decoder.write(piece);
}
