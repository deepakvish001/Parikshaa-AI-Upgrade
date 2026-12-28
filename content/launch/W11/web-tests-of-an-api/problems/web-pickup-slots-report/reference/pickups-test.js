import assert from "node:assert/strict";
import { once } from "node:events";
import { test } from "node:test";
import { createApp } from "./pickups.js";
import { openStore } from "./store.js";

const MINUTE = 60 * 1000;

async function openCounter(t) {
  const server = createApp(openStore()).listen(0);
  t.after(() => server.close());
  await once(server, "listening");
  const slots = `http://localhost:${server.address().port}/slots`;
  const post = (path, body = {}) =>
    fetch(`${slots}/${path}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });

  return {
    hold: (time, name) => post(`${time}/holds`, { name }),
    confirm: (time, id) => post(`${time}/holds/${id}/confirm`),
    free: async (time) => (await (await fetch(`${slots}/${time}`)).json()).free,
  };
}

test("a slot has two places", async (t) => {
  const counter = await openCounter(t);

  assert.equal((await counter.hold("17:00", "Harsh")).status, 201);
  assert.equal((await counter.hold("17:00", "Kavita")).status, 201);
  assert.equal((await counter.hold("17:00", "Imran")).status, 409);
  assert.equal(await counter.free("17:00"), 0);
});

test("the last place goes to one of two who ask at the same moment", async (t) => {
  const counter = await openCounter(t);
  await counter.hold("17:00", "Imran");

  const answers = await Promise.all([counter.hold("17:00", "Harsh"), counter.hold("17:00", "Kavita")]);
  assert.deepEqual(answers.map((answer) => answer.status).sort(), [201, 409]);
  assert.equal(await counter.free("17:00"), 0);
});

test("a hold without a confirmation ends after ten minutes", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: new Date("2026-06-12T16:00:00+05:30") });
  const counter = await openCounter(t);
  const { id } = await (await counter.hold("17:00", "Kavita")).json();

  t.mock.timers.tick(10 * MINUTE - 1000);
  assert.equal(await counter.free("17:00"), 1);
  t.mock.timers.tick(1000);
  assert.equal(await counter.free("17:00"), 2);
  assert.equal((await counter.confirm("17:00", id)).status, 410);
});

test("a confirmed place stays taken", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: new Date("2026-06-12T16:00:00+05:30") });
  const counter = await openCounter(t);
  const { id } = await (await counter.hold("17:00", "Mrs Desai")).json();

  t.mock.timers.tick(5 * MINUTE);
  assert.equal((await counter.confirm("17:00", id)).status, 200);
  t.mock.timers.tick(15 * MINUTE);
  assert.equal(await counter.free("17:00"), 1);
});

test("a confirmation and a new hold at the same moment both count", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: new Date("2026-06-12T16:00:00+05:30") });
  const counter = await openCounter(t);
  const { id } = await (await counter.hold("17:00", "Mrs Desai")).json();

  await Promise.all([counter.confirm("17:00", id), counter.hold("17:00", "Harsh")]);
  assert.equal(await counter.free("17:00"), 0);
  t.mock.timers.tick(10 * MINUTE);
  assert.equal(await counter.free("17:00"), 1);
});
