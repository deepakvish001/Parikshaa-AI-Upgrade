import assert from "node:assert/strict";
import { once } from "node:events";
import { test } from "node:test";
import { createApp } from "./pickups.js";
import { openStore } from "./store.js";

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
