// The server. It is finished: read it, but the work is in live.js.
import { createServer } from "node:http";
import { bursts, memory } from "./burst.js";
import { every, move } from "./clock.js";
import { Live } from "./live.js";
import { count, draw } from "./painter.js";
import { Phone } from "./phone.js";

const STATUS = { no_such_match: 404, match_exists: 409 };

const live = new Live({ every, draw });
const phones = new Map();
const phone = (name) => phones.get(name) ?? phones.set(name, new Phone(name)).get(name);

const bodyOf = async (req) => {
  let text = "";
  for await (const part of req) text += part;
  return text === "" ? {} : JSON.parse(text);
};

// "GET /matches/:id/events" -> [right status, what to answer]
const PAGES = {
  "POST /matches": (_, asked) => [201, live.open(asked.match)],
  "DELETE /matches/:id": ([match]) => [200, live.close(match)],
  "POST /matches/:id/events": ([match], asked) => [201, live.say(match, asked.text)],
  "GET /matches/:id/events": ([match], _, query) => [200, live.events(match, Number(query.get("after") ?? 0))],
  "POST /matches/:id/phones": ([match], asked) => [200, live.join(match, phone(asked.phone))],
  "DELETE /matches/:id/phones/:id": ([match, name]) => [200, live.leave(match, phone(name))],
  "GET /cards/:id": ([name]) => [200, live.card(name)],
  // The rest is not for you to write.
  "GET /phones/:id": ([name]) => [200, { heard: phone(name).heard }],
  "POST /phones/:id": ([name], asked) => [200, void (phone(name).on = asked.on)],
  "GET /drawn": () => [200, { drawn: count() }],
  "POST /clock": (_, asked) => [200, move(asked.ms)],
  "POST /burst": (_, asked) => [200, bursts[asked.kind](live)],
  "GET /memory": () => [200, { mb: memory() }],
};

createServer(async (req, res) => {
  const send = (status, body) => {
    res.writeHead(status, { "content-type": "application/json" });
    res.end(JSON.stringify(body ?? {}));
  };
  try {
    const asked = await bodyOf(req);
    const { pathname, searchParams } = new URL(req.url, "http://score");
    const [first, one, second, two] = pathname.split("/").slice(1);
    const page = PAGES[`${req.method} /${[first, one && ":id", second, two && ":id"].filter(Boolean).join("/")}`];
    if (page === undefined) return send(404, { error: "no_such_page" });
    const [right, out] = page([one, two], asked, searchParams);
    send(out?.error === undefined ? right : (STATUS[out.error] ?? 500), out);
  } catch (error) {
    console.error(error);
    send(500, { error: "crashed" });
  }
}).listen(process.env.PORT);
