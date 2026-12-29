// The server. It is finished: read it, but the work is in evals.js.
import { createServer } from "node:http";
import { Evals } from "./evals.js";
import { model, seen } from "./model.js";

const evals = new Evals({ model, atOnce: 4 });

const bodyOf = async (req) => {
  let text = "";
  for await (const part of req) text += part;
  return text === "" ? {} : JSON.parse(text);
};

createServer(async (req, res) => {
  const send = (status, body) => {
    res.writeHead(status, { "content-type": "application/json" });
    res.end(JSON.stringify(body));
  };
  const answer = (out) => send(out.error === "no_such_run" ? 404 : 200, out);
  try {
    const { pathname, searchParams } = new URL(req.url, "http://localhost");
    const id = /^\/runs\/(\w+)$/.exec(pathname)?.[1];
    if (req.method === "POST" && pathname === "/runs") {
      const { prompt, cases } = await bodyOf(req);
      return answer(await evals.run(prompt, cases));
    }
    if (req.method === "GET" && id !== undefined) return answer(evals.get(id));
    if (req.method === "GET" && pathname === "/compare") return answer(evals.compare(searchParams.get("before"), searchParams.get("after")));
    if (req.method === "GET" && pathname === "/model") return send(200, seen);
    send(404, { error: "no_such_page" });
  } catch (error) {
    console.error(error);
    send(500, { error: "crashed" });
  }
}).listen(process.env.PORT);
