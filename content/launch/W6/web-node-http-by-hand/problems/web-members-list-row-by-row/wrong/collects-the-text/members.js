import { readRows } from "./register.js";

// Called by server.js for GET /members.
export async function sendMembers(res) {
  res.writeHead(200, { "content-type": "application/json" });
  const texts = [];
  for await (const row of readRows()) texts.push(JSON.stringify(row));
  res.write("[");
  res.write(texts.join(",\n"));
  res.end("]\n");
}
