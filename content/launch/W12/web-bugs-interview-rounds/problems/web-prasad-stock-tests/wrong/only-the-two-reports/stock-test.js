import assert from "node:assert/strict";
import { once } from "node:events";
import { test } from "node:test";
import { makeApp } from "./routes.js";
import { makeStock } from "./stock.js";

// Opens the app with this stock on a free port, and closes it when the test is over.
async function open(t, stock) {
  const server = makeApp(makeStock(stock)).listen(0, "127.0.0.1");
  t.after(() => server.close());
  await once(server, "listening");
  return async (path, body) => {
    const options = body && { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) };
    const answer = await fetch(`http://127.0.0.1:${server.address().port}${path}`, options);
    return { status: answer.status, data: await answer.json() };
  };
}

const TODAY = "2026-11-20";
const batch = (item, kg, goodTill) => ({ item, kg, goodTill });

// 5 kg must go first, though it stands second. 8 kg are spoiled since yesterday.
const ghee = {
  today: TODAY,
  batches: [batch("ghee", 10, "2026-12-05"), batch("ghee", 5, "2026-11-22"), batch("ghee", 8, "2026-11-19"), batch("besan", 7, "2026-12-30")],
};

test("more than there is: refused, and nothing has gone", async (t) => {
  const ask = await open(t, ghee);
  const before = (await ask("/stock/ghee")).data;
  assert.equal((await ask("/stock/out", { item: "ghee", kg: 20 })).status, 409);
  assert.deepEqual((await ask("/stock/ghee")).data, before);
});

test("minus 5 kg are refused", async (t) => {
  const ask = await open(t, ghee);
  assert.equal((await ask("/stock/out", { item: "ghee", kg: -5 })).status, 400);
  assert.equal((await ask("/stock/ghee")).data.kg, 15);
});
