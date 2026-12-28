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

test("4 of 10 kg of ghee go out", async (t) => {
  const ask = await open(t, {
    today: "2026-11-20",
    batches: [{ item: "ghee", kg: 10, goodTill: "2026-12-05" }],
  });
  const out = await ask("/stock/out", { item: "ghee", kg: 4 });
  assert.equal(out.status, 200);
  assert.deepEqual(out.data, { item: "ghee", kg: 6 });
});
