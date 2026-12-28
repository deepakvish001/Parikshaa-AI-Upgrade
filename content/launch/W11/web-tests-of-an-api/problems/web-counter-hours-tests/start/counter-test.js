import assert from "node:assert/strict";
import { once } from "node:events";
import { after, before, test } from "node:test";
import { setTimeout as wait } from "node:timers/promises";
import { createApp } from "./counter.js";

let server;
let office;

before(async () => {
  server = createApp().listen(0);
  await once(server, "listening");
  office = `http://localhost:${server.address().port}`;
});

after(() => server.close());

const askForToken = (name) =>
  fetch(`${office}/tokens`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ name }),
  });

test("the counter is open", async () => {
  const answer = await fetch(`${office}/counter`);
  assert.equal(answer.status, 200);
  assert.ok((await answer.json()).open);
});

test("a visitor gets a token", async () => {
  const answer = await askForToken("Lata");
  assert.ok(answer.ok);
});

test("the tokens are on the board", async () => {
  await askForToken("Om");
  await wait(50);
  const board = await (await fetch(`${office}/board`)).json();
  assert.deepEqual(board.map((row) => row.name), ["Lata", "Om"]);
});
