import assert from "node:assert/strict";
import { once } from "node:events";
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

async function test(name, work) {
  const after = [];
  try {
    await work({ after: (fn) => after.push(fn) });
    console.log(`ok      ${name}`);
  } catch (err) {
    console.log(`FAILED  ${name}: ${err.message}`);
  }
  after.forEach((fn) => fn());
}

const TODAY = "2026-11-20";
const batch = (item, kg, goodTill) => ({ item, kg, goodTill });

// 5 kg must go first, though it stands second. 8 kg are spoiled since yesterday.
const ghee = {
  today: TODAY,
  batches: [batch("ghee", 10, "2026-12-05"), batch("ghee", 5, "2026-11-22"), batch("ghee", 8, "2026-11-19"), batch("besan", 7, "2026-12-30")],
};

await test("the store shows what is good, the soonest first", async (t) => {
  const ask = await open(t, ghee);
  const { status, data } = await ask("/stock/ghee");
  assert.equal(status, 200);
  assert.deepEqual(data, { item: "ghee", kg: 15, batches: [{ kg: 5, goodTill: "2026-11-22" }, { kg: 10, goodTill: "2026-12-05" }] });
});

await test("what is good till the soonest goes first, and an empty batch is gone", async (t) => {
  const ask = await open(t, ghee);
  const first = await ask("/stock/out", { item: "ghee", kg: 3 });
  assert.equal(first.status, 200);
  assert.deepEqual(first.data, { item: "ghee", kg: 12 });
  assert.deepEqual((await ask("/stock/ghee")).data.batches, [{ kg: 2, goodTill: "2026-11-22" }, { kg: 10, goodTill: "2026-12-05" }]);

  await ask("/stock/out", { item: "ghee", kg: 6 });
  assert.deepEqual((await ask("/stock/ghee")).data.batches, [{ kg: 6, goodTill: "2026-12-05" }]);
  assert.equal((await ask("/stock/besan")).data.kg, 7);
});

await test("more than there is: refused, and nothing has gone", async (t) => {
  const ask = await open(t, ghee);
  const before = (await ask("/stock/ghee")).data;
  assert.equal((await ask("/stock/out", { item: "ghee", kg: 20 })).status, 409);
  assert.deepEqual((await ask("/stock/ghee")).data, before);
});

await test("all of it may go", async (t) => {
  const ask = await open(t, ghee);
  assert.equal((await ask("/stock/out", { item: "ghee", kg: 15 })).status, 200);
  assert.deepEqual((await ask("/stock/ghee")).data, { item: "ghee", kg: 0, batches: [] });
});

for (const kg of [-5, 0, "5", undefined]) {
  await test(`kg: ${JSON.stringify(kg)} is refused, and nothing changes`, async (t) => {
    const ask = await open(t, ghee);
    const before = (await ask("/stock/ghee")).data;
    assert.equal((await ask("/stock/out", { item: "ghee", kg })).status, 400);
    assert.deepEqual((await ask("/stock/ghee")).data, before);
  });
}

await test("good on its last day, spoiled on the next", async (t) => {
  const batches = [batch("curd", 4, "2026-11-20"), batch("curd", 9, "2026-11-19")];
  const ask = await open(t, { today: TODAY, batches });
  assert.deepEqual((await ask("/stock/curd")).data, { item: "curd", kg: 4, batches: [{ kg: 4, goodTill: "2026-11-20" }] });
  assert.equal((await ask("/stock/out", { item: "curd", kg: 5 })).status, 409);
  assert.equal((await ask("/stock/out", { item: "curd", kg: 4 })).status, 200);
});

await test("low is under the least, not at it", async (t) => {
  const ask = await open(t, { ...ghee, least: { ghee: 16, besan: 7 } });
  assert.deepEqual((await ask("/stock/low")).data, [{ item: "ghee", kg: 15, least: 16 }]);
});
