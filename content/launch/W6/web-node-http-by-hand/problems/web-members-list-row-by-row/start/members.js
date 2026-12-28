import { readRows } from "./register.js";

// Called by server.js for GET /members.
export async function sendMembers(res) {
  const rows = [];
  for await (const row of readRows()) rows.push(row);

  res.writeHead(200, { "content-type": "application/json" });
  res.end(JSON.stringify(rows));
}
