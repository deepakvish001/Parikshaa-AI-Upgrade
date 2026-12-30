// The server. It is finished: read it, but the work is in seating.js and in the files you add.
import { createServer } from "node:http";
import { db } from "./db.js";
import { printer } from "./printer.js";
import { Seating } from "./seating.js";

const STATUS = { no_such_room: 404, room_exists: 409, student_exists: 409, already_closed: 409, not_written_yet: 501 };

const seating = new Seating({ db, printer });
await seating.open();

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
    const body = await bodyOf(req);
    const closing = /^\/rooms\/(\w+)\/close$/.exec(req.url)?.[1];
    if (req.method === "POST" && req.url === "/rooms") return answer(201, await seating.addRoom(body));
    if (req.method === "POST" && closing !== undefined) return answer(200, await seating.closeRoom(closing));
    if (req.method === "POST" && req.url === "/students") return answer(201, await seating.addStudents(body.students));
    if (req.method === "POST" && req.url === "/seating") return answer(200, await seating.seatAll());
    if (req.method === "GET" && req.url === "/seating") return answer(200, await seating.plan());
    if (req.method === "GET" && req.url === "/slips") return send(200, await printer.slips());
    send(404, { error: "no_such_page" });
  } catch (error) {
    console.error(error);
    send(500, { error: "crashed" });
  }
}).listen(process.env.PORT);
