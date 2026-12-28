import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import { setTimeout as wait } from "node:timers/promises";

// The two offices, played by two small servers on this machine.
// trips.json says what each office answers for a trip, after how many ms ("after"), or how it fails ("does").
const trips = new Map(Object.entries(JSON.parse(readFileSync("trips.json", "utf8"))));
let atWork = 0;

async function open(office) {
  const server = createServer(async (req, res) => {
    const send = (status, body) => res.writeHead(status, { "content-type": "application/json" }).end(body);
    const trip = trips.get(req.url.replace("/trips/", ""));
    if (!trip) return send(office === "seats" ? 404 : 200, "[]");

    atWork += 1;
    console.log(`${office} office begins, offices at work: ${atWork}`);
    const { says, does, after = 40 } = trip[office];
    await wait(after);
    atWork -= 1;

    if (does === "breaks the line") return req.socket.destroy();
    if (does === "fails") return send(500, "[]");
    if (does === "is being painted") return send(200, "<h1>Closed for painting</h1>");
    send(200, JSON.stringify(says));
  });
  await new Promise((ready) => server.listen(0, "127.0.0.1", ready));
  server.unref();
  return `http://127.0.0.1:${server.address().port}`;
}

export const SEATS_URL = await open("seats");
export const NEWS_URL = await open("news");

// The very first call of a program takes longer than the others. It is made here.
await fetch(NEWS_URL).then((answer) => answer.text());
