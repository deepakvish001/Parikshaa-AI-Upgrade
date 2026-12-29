// The server. It is finished: read it, but the work is in results.js.
import { createServer } from "node:http";
import { data } from "./data.js";
import { whoIs } from "./people.js";
import { Results } from "./results.js";

const STATUS = { no_such_result: 404, not_allowed: 403 };
const results = new Results({ data });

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
  const answer = (out) => send(out.error === undefined ? 200 : (STATUS[out.error] ?? 500), out);
  try {
    const who = whoIs(req.headers.authorization);
    if (who === undefined) return send(401, { error: "who_are_you" });
    const { pathname, searchParams } = new URL(req.url, "http://college");
    const asked = (name) => searchParams.get(name) ?? undefined;
    if (req.method === "GET" && pathname === "/results") return answer(results.list(who, { student: asked("student"), subject: asked("subject") }));
    const id = /^\/results\/(\w+)$/.exec(pathname)?.[1];
    if (req.method === "GET" && id !== undefined) return answer(results.one(who, id));
    if (req.method === "PATCH" && id !== undefined) return answer(results.change(who, id, await bodyOf(req)));
    send(404, { error: "no_such_page" });
  } catch (error) {
    console.error(error);
    send(500, { error: "crashed" });
  }
}).listen(process.env.PORT);
