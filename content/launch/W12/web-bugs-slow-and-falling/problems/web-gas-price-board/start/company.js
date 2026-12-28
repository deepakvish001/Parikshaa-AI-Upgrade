import { createServer } from "node:http";
import { once } from "node:events";
import { readFile } from "node:fs/promises";

// Stands in for the oil company's own computer, which is not ours to change.
// mode: "answers", "fails", "silent" (does not say a word) or "halfway" (stops in the middle of its answer).
// After a silence of 1.5 seconds it hangs up by itself. hungUp counts how often it came to that.
const SILENCE = 1500;
const list = JSON.parse(await readFile("data/company.json", "utf8"));
export const company = { mode: "answers", asked: 0, hungUp: 0, rise: 0 };

function prices() {
  const cylinders = list.cylinders.map((one) => ({ ...one, rupees: one.rupees + company.rise }));
  return JSON.stringify({ ...list, cylinders });
}

function stopTalking(res) {
  const end = setTimeout(() => {
    company.hungUp += 1;
    res.destroy();
  }, SILENCE);
  res.on("close", () => clearTimeout(end));
}

const server = createServer((req, res) => {
  if (req.url !== "/prices") return res.end();
  company.asked += 1;
  if (company.mode === "silent") return stopTalking(res);
  if (company.mode === "fails") return res.writeHead(500).end("Try later");

  res.writeHead(200, { "content-type": "application/json" });
  if (company.mode === "halfway") {
    res.write(prices().slice(0, 60));
    return stopTalking(res);
  }
  setTimeout(() => res.end(prices()), 20);
});

server.listen(0, "127.0.0.1");
await once(server, "listening");
const address = `http://127.0.0.1:${server.address().port}`;
await fetch(address);

export const PRICES_URL = `${address}/prices`;
