import cluster from "node:cluster";
import { createServer } from "node:http";
import { json } from "node:stream/consumers";
import { askOffice } from "./ask.js";

async function answer(req) {
  const route = `${req.method} ${req.url}`;
  if (route === "GET /tokens") return [200, await askOffice({ want: "list" })];
  if (route === "POST /tokens") {
    const sent = await json(req).catch(() => null);
    if (typeof sent?.name !== "string") return [400, { error: "Who is it for?" }];
    return [201, await askOffice({ want: "token", name: sent.name })];
  }
  // Only for trying it out: this counter's process ends, as after a bad fault.
  if (route === "POST /fall") return [202, { falling: cluster.worker.id }];
  return [404, { error: "There is no such address" }];
}

const server = createServer(async (req, res) => {
  const [status, value] = await answer(req);
  if (status === 202) res.on("close", () => process.exit(1));
  res.writeHead(status, { "content-type": "application/json", connection: "close" });
  res.end(JSON.stringify(value));
});

// All counters listen on the same port. The office's process shares the callers out.
server.listen(process.env.PORT, () => console.log(`Counter ${cluster.worker.id} is open`));
