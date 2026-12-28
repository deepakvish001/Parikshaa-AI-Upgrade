import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { readRows } from "./register.js";

// The answer's text, piece by piece: [ row , row , row ]
async function* asJson(rows) {
  yield "[";
  let before = "";
  for await (const row of rows) {
    yield before + JSON.stringify(row);
    before = ",\n";
  }
  yield "]\n";
}

// Called by server.js for GET /members.
export async function sendMembers(res) {
  res.writeHead(200, { "content-type": "application/json" });
  // pipeline asks for the next piece only when the line has room for it.
  await pipeline(Readable.from(asJson(readRows())), res);
}
