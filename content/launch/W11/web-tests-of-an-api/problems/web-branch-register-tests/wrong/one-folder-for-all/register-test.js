import assert from "node:assert/strict";
import { once } from "node:events";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, before, test } from "node:test";
import { createApp } from "./app.js";
import { openRegister } from "./register.js";

let folder;

before(async () => {
  folder = await mkdtemp(join(tmpdir(), "branches-"));
});

after(() => rm(folder, { recursive: true }));

async function openOffice(t) {
  const server = createApp(await openRegister(folder)).listen(0);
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

test("a branch is added", async (t) => {
  const office = await openOffice(t);
  const answer = await office.add("NGP-7", "Wardha");
  const { code, town } = await answer.json();
  assert.equal(answer.status, 201);
  assert.deepEqual({ code, town }, { code: "NGP-7", town: "Wardha" });
});

test("a code that is taken is refused and keeps its town", async (t) => {
  const office = await openOffice(t);
  const answer = await office.add("NGP-7", "Katol");
  assert.equal(answer.status, 409);
  assert.deepEqual(await office.list(), ["NGP-7 Wardha"]);
});

test("the list goes by the code", async (t) => {
  const office = await openOffice(t);
  await office.add("NGP-3", "Katol");
  assert.deepEqual(await office.list(), ["NGP-3 Katol", "NGP-7 Wardha"]);
});

test("a branch is deleted once", async (t) => {
  const office = await openOffice(t);
  assert.equal((await office.remove("NGP-7")).status, 204);
  assert.equal((await office.remove("NGP-7")).status, 404);
});

test("a deleted branch stays deleted", async (t) => {
  const office = await openOffice(t);
  assert.deepEqual(await office.list(), ["NGP-3 Katol"]);
});
