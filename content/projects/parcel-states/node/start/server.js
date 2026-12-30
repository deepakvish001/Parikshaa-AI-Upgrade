// The server. It is finished: read it, but the work is in parcels.js.
import { createServer } from "node:http";
import { Parcels } from "./parcels.js";
import { store } from "./store.js";

const STATUS = { no_such_state: 400, no_such_parcel: 404 };

const parcels = new Parcels({ store });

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
    if (req.method === "POST" && req.url === "/scans") {
      const { scan, parcel, state, place, at } = await bodyOf(req);
      return answer(await parcels.take({ scan, parcel, state, place, at }));
    }
    const [, id] = /^\/parcels\/(\w+)$/.exec(req.url) ?? [];
    if (req.method === "GET" && id !== undefined) return answer(await parcels.page(id));
    send(404, { error: "no_such_page" });
  } catch (error) {
    console.error(error);
    send(500, { error: "crashed" });
  }
}).listen(process.env.PORT);
