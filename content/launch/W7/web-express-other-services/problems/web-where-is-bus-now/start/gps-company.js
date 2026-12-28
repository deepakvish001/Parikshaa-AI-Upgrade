import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import { setTimeout as wait } from "node:timers/promises";

// The GPS company, played by a small server on this machine.
// vehicles.json says where each bus is, and in "does" how the company behaves when asked for it.
const vehicles = new Map(Object.entries(JSON.parse(readFileSync("vehicles.json", "utf8"))));

const server = createServer(async (req, res) => {
  const send = (status, type, text) => res.writeHead(status, { "content-type": type }).end(text);
  const key = req.headers["x-api-key"];
  if (key !== process.env.GPS_KEY) return send(401, "text/plain", "Unknown key");

  const no = /^\/vehicles\/([^/]+)$/.exec(new URL(req.url, "http://gps").pathname)?.[1];
  const vehicle = no && vehicles.get(no);
  if (!vehicle) return send(404, "application/json", '{"message": "unknown vehicle"}');

  const { does, ...place } = vehicle;
  const text = JSON.stringify({ vehicle: no, ...place });
  if (does === "fails") return send(500, "text/plain", `Database down, request of key ${key}`);
  if (does === "is being repaired") return send(200, "text/html", "<h1>Back at 10:00</h1>");
  if (does === "breaks the line") return req.socket.destroy();
  if (does === "is slow") await wait(300);
  if (does === "is slow in the middle") {
    res.writeHead(200, { "content-type": "application/json" }).write(text.slice(0, 12));
    await wait(300);
    return res.end(text.slice(12));
  }
  send(200, "application/json", text);
});

await new Promise((ready) => server.listen(0, "127.0.0.1", ready));
server.unref();
export const GPS_URL = `http://127.0.0.1:${server.address().port}`;

// The very first call of a program takes longer than the others. It is made here.
await fetch(GPS_URL).then((answer) => answer.text());
