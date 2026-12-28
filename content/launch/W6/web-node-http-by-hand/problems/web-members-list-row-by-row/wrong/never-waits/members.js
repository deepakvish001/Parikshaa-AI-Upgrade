import { readRows } from "./register.js";

// Called by server.js for GET /members.
export async function sendMembers(res) {
  res.writeHead(200, { "content-type": "application/json" });
  res.write("[");
  let before = "";
  for await (const row of readRows()) {
    res.write(before + JSON.stringify(row));
    before = ",\n";
  }
  res.end("]\n");
}
