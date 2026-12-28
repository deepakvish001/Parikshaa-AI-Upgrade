import assert from "node:assert/strict";
import { once } from "node:events";
import { afterEach, beforeEach, test } from "node:test";
import { createApp } from "./app.js";

let server;
let desk;

beforeEach(async () => {
  server = createApp().listen(0);
  await once(server, "listening");
  desk = `http://localhost:${server.address().port}`;
});

// Runs after a red test too, so the program can always end.
afterEach(() => server.close());

const bookParcel = () =>
  fetch(`${desk}/parcels`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ to: "Thrissur", grams: 750 }),
  });

test("a booking answers 201 with the parcel and its address", async () => {
  const answer = await bookParcel();
  const { id, to, grams, status } = await answer.json();
  assert.equal(answer.status, 201);
  assert.equal(id, "KLM-1");
  assert.deepEqual({ to, grams, status }, { to: "Thrissur", grams: 750, status: "booked" });
  assert.equal(answer.headers.get("location"), `/parcels/${id}`);
});

test("the address gives the booked parcel", async () => {
  const booked = await (await bookParcel()).json();
  const answer = await fetch(`${desk}/parcels/${booked.id}`);
  const { id, to, grams, status } = await answer.json();
  assert.equal(answer.status, 200);
  assert.deepEqual({ id, to, grams, status }, { id: booked.id, to: "Thrissur", grams: 750, status: "booked" });
});

test("the slip is plain text", async () => {
  const { id } = await (await bookParcel()).json();
  const answer = await fetch(`${desk}/parcels/${id}/slip`);
  assert.equal(answer.status, 200);
  assert.equal(answer.headers.get("content-type"), "text/plain; charset=utf-8");
  assert.equal(await answer.text(), `${id} to Thrissur`);
});
