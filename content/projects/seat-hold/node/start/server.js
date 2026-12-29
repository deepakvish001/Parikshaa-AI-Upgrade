// The server. It is finished: read it, but the work is in seats.js.
import { createServer } from "node:http";
import { Seats } from "./seats.js";
import { store } from "./store.js";

const STATUS = { no_such_seat: 404, no_such_hold: 404, seat_taken: 409, hold_over: 410, not_written_yet: 501 };

// The checks move the clock with POST /clock, so nobody has to wait 5 minutes.
let ahead = 0;

const seats = new Seats({
  seats: ["A1", "A2", "A3", "A4", "A5", "A6", "A7", "A8"],
  holdMs: 5 * 60 * 1000,
  now: () => Date.now() + ahead,
  store,
});
await seats.open();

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
  const answer = (right, out) => send(out.error === undefined ? right : (STATUS[out.error] ?? 500), out);
  try {
    if (req.method === "GET" && req.url === "/seats") return send(200, { free: seats.free() });
    if (req.method === "POST" && req.url === "/holds") {
      const { seat, user } = await bodyOf(req);
      return answer(201, await seats.hold(seat, user));
    }
    const pay = /^\/holds\/(\w+)\/pay$/.exec(req.url);
    if (req.method === "POST" && pay !== null) return answer(200, await seats.pay(pay[1]));
    if (req.method === "POST" && req.url === "/clock") {
      ahead += (await bodyOf(req)).minutes * 60 * 1000;
      return send(200, {});
    }
    send(404, { error: "no_such_page" });
  } catch (error) {
    console.error(error);
    send(500, { error: "crashed" });
  }
}).listen(process.env.PORT);
