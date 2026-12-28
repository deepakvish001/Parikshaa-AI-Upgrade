import { createServer } from "node:http";
import { once } from "node:events";
import { readFile } from "node:fs/promises";

// Stands in for the oil company's own computer, which is not ours to change.
// mode: "answers", "fails", "silent" (never says a word) or "halfway" (stops in the middle of its answer).
const list = JSON.parse(await readFile("data/company.json", "utf8"));
export const company = { mode: "answers", asked: 0, rise: 0 };

function prices() {
  const cylinders = list.cylinders.map((one) => ({ ...one, rupees: one.rupees + company.rise }));
  return JSON.stringify({ ...list, cylinders });
}

const server = createServer((req, res) => {
  if (req.url !== "/prices") return res.end();
  company.asked += 1;
  if (company.mode === "silent") return;
  if (company.mode === "fails") return res.writeHead(500).end("Try later");

  res.writeHead(200, { "content-type": "application/json" });
  if (company.mode === "halfway") return res.write(prices().slice(0, 60));
  setTimeout(() => res.end(prices()), 20);
});

server.listen(0, "127.0.0.1");
await once(server, "listening");
const address = `http://127.0.0.1:${server.address().port}`;
await fetch(address);

export const PRICES_URL = `${address}/prices`;
