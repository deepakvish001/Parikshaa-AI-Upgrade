import assert from "node:assert/strict";
import { once } from "node:events";
import { test } from "node:test";
import { createApp } from "./app.js";
import { openRegister } from "./register.js";

async function openOffice(t) {
  const server = createApp(await openRegister("data")).listen(0);
  t.after(() => server.close());
  await once(server, "listening");
  const address = `http://localhost:${server.address().port}/branches`;

  return {
    add: (code, town) =>
      fetch(address, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ code, town }),
      }),
    remove: (code) => fetch(`${address}/${code}`, { method: "DELETE" }),
    async list() {
      const answer = await fetch(address);
      assert.equal(answer.status, 200);
      return (await answer.json()).map(({ code, town }) => `${code} ${town}`);
    },
  };
}

const OFFICE = ["NGP-1 Sitabuldi", "NGP-2 Kamptee", "NGP-5 Hingna"];

test("a branch is added in its place", async (t) => {
  const office = await openOffice(t);
  const answer = await office.add("NGP-3", "Katol");
  assert.equal(answer.status, 201);
  assert.deepEqual(await office.list(), OFFICE.toSpliced(2, 0, "NGP-3 Katol"));
  await office.remove("NGP-3");
});

test("a code that is taken is refused and keeps its town", async (t) => {
  const office = await openOffice(t);
  const answer = await office.add("NGP-5", "Wardha");
  assert.equal(answer.status, 409);
  assert.deepEqual(await office.list(), OFFICE);
});

test("a register opened again knows what was added and deleted", async (t) => {
  const yesterday = await openOffice(t);
  await yesterday.add("NGP-7", "Wardha");
  const today = await openOffice(t);
  assert.deepEqual(await today.list(), [...OFFICE, "NGP-7 Wardha"]);

  assert.equal((await today.remove("NGP-7")).status, 204);
  assert.equal((await today.remove("NGP-7")).status, 404);
  const tomorrow = await openOffice(t);
  assert.deepEqual(await tomorrow.list(), OFFICE);
});
