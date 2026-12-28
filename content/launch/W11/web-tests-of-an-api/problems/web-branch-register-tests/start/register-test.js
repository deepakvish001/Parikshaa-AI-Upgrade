import assert from "node:assert/strict";
import { once } from "node:events";
import { after, before, test } from "node:test";
import { createApp } from "./app.js";
import { openRegister } from "./register.js";

let server;
let office;

before(async () => {
  const register = await openRegister("data");
  server = createApp(register).listen(0);
  await once(server, "listening");
  office = `http://localhost:${server.address().port}`;
});

after(() => server.close());

test("a branch can be added", async () => {
  const answer = await fetch(`${office}/branches`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ code: "NGP-7", town: "Wardha" }),
  });
  assert.equal(answer.status, 201);
});

test("the new branch is in the list", async () => {
  const list = await (await fetch(`${office}/branches`)).json();
  assert.equal(list.length, 4);
  assert.equal(list[3].town, "Wardha");
});

test("a branch can be deleted", async () => {
  const answer = await fetch(`${office}/branches/NGP-5`, { method: "DELETE" });
  assert.equal(answer.status, 204);
});
