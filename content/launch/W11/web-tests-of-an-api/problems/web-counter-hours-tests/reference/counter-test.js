import assert from "node:assert/strict";
import { once } from "node:events";
import { test } from "node:test";
import { setTimeout as wait } from "node:timers/promises";
import { createApp } from "./counter.js";

const WEDNESDAY_NOON = "2026-06-10T12:00:00+05:30";

// A new counter for each test, at a time that the test chooses.
async function openOffice(t, time) {
  t.mock.timers.enable({ apis: ["Date"], now: new Date(time) });
  const server = createApp().listen(0);
  t.after(() => server.close());
  await once(server, "listening");
  const address = `http://localhost:${server.address().port}`;
  const read = async (path) => (await fetch(`${address}/${path}`)).json();

  return {
    isOpen: async () => (await read("counter")).open,
    board: () => read("board"),
    askForToken: (name) =>
      fetch(`${address}/tokens`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name }),
      }),
  };
}

// Tries again and again, so it waits as long as this machine needs and no longer.
async function eventually(check) {
  const limit = performance.now() + 1200;
  while (true) {
    try {
      return await check();
    } catch (error) {
      if (performance.now() > limit) throw error;
      await wait(10);
    }
  }
}

const HOURS = [
  ["Wednesday 09:59", "2026-06-10T09:59:59+05:30", false],
  ["Wednesday 10:00", "2026-06-10T10:00:00+05:30", true],
  ["Wednesday 17:59", "2026-06-10T17:59:59+05:30", true],
  ["Wednesday 18:00", "2026-06-10T18:00:00+05:30", false],
  ["Saturday noon", "2026-06-13T12:00:00+05:30", true],
  ["Sunday noon", "2026-06-14T12:00:00+05:30", false],
];

for (const [name, time, open] of HOURS) {
  test(`${name}: ${open ? "open" : "closed"}`, async (t) => {
    const office = await openOffice(t, time);
    assert.equal(await office.isOpen(), open);
  });
}

test("tokens are numbered from 1", async (t) => {
  const office = await openOffice(t, WEDNESDAY_NOON);
  const first = await office.askForToken("Lata");
  assert.equal(first.status, 201);
  assert.equal((await first.json()).token, 1);
  assert.equal((await (await office.askForToken("Om")).json()).token, 2);
});

test("a closed counter refuses and uses up no number", async (t) => {
  const office = await openOffice(t, "2026-06-10T09:59:59+05:30");
  assert.equal((await office.askForToken("Lata")).status, 409);

  t.mock.timers.tick(1000);
  assert.equal((await (await office.askForToken("Om")).json()).token, 1);
});

test("everyone with a token comes on the board", async (t) => {
  const office = await openOffice(t, WEDNESDAY_NOON);
  await office.askForToken("Lata");
  await office.askForToken("Om");

  await eventually(async () => {
    const rows = await office.board();
    assert.deepEqual(rows.map(({ token, name }) => `${token} ${name}`).sort(), ["1 Lata", "2 Om"]);
  });
});
