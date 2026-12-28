import assert from "node:assert/strict";
import { once } from "node:events";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, test } from "node:test";
import { createApp } from "./app.js";
import { openRegister } from "./register.js";

let folder;

beforeEach(async () => {
  folder = await mkdtemp(join(tmpdir(), "branches-"));
});

afterEach(() => rm(folder, { recursive: true }));

// Starts the app on this test's folder. Called again, it opens the same register once more.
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
      const branches = await answer.json();
      return branches.map(({ code, town }) => `${code} ${town}`).sort();
    },
  };
}

test("an empty folder is a register without branches", async (t) => {
  const office = await openOffice(t);
  assert.deepEqual(await office.list(), []);
});

test("a branch is added", async (t) => {
  const office = await openOffice(t);
  const answer = await office.add("NGP-7", "Wardha");
  const { code, town } = await answer.json();
  assert.equal(answer.status, 201);
  assert.deepEqual({ code, town }, { code: "NGP-7", town: "Wardha" });
  assert.deepEqual(await office.list(), ["NGP-7 Wardha"]);
});

test("a code that is taken is refused and keeps its town", async (t) => {
  const office = await openOffice(t);
  await office.add("NGP-7", "Wardha");
  const answer = await office.add("NGP-7", "Katol");
  assert.equal(answer.status, 409);
  assert.deepEqual(await office.list(), ["NGP-7 Wardha"]);
});

test("the list holds every branch", async (t) => {
  const office = await openOffice(t);
  await office.add("NGP-8", "Umred");
  await office.add("NGP-3", "Katol");
  await office.add("NGP-7", "Wardha");
  assert.deepEqual(await office.list(), ["NGP-3 Katol", "NGP-7 Wardha", "NGP-8 Umred"]);
});

test("a branch is deleted once", async (t) => {
  const office = await openOffice(t);
  await office.add("NGP-7", "Wardha");
  assert.equal((await office.remove("NGP-7")).status, 204);
  assert.deepEqual(await office.list(), []);
  assert.equal((await office.remove("NGP-7")).status, 404);
});

test("a register opened again knows what was added and deleted", async (t) => {
  const yesterday = await openOffice(t);
  await yesterday.add("NGP-7", "Wardha");
  await yesterday.add("NGP-8", "Umred");
  await yesterday.remove("NGP-7");

  const today = await openOffice(t);
  assert.deepEqual(await today.list(), ["NGP-8 Umred"]);
});
