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

test("a booking answers 201 with the parcel", async () => {
  const answer = await bookParcel();
  const { to, grams, status } = await answer.json();
  assert.equal(answer.status, 201);
  assert.deepEqual({ to, grams, status }, { to: "Thrissur", grams: 750, status: "booked" });
});

test("the address gives the booked parcel", async () => {
  const { id } = await (await bookParcel()).json();
  const answer = await fetch(`${desk}/parcels/${id}`);
  assert.equal(answer.status, 200);
});

test("the slip can be read", async () => {
  const { id } = await (await bookParcel()).json();
  const answer = await fetch(`${desk}/parcels/${id}/slip`);
  assert.equal(answer.status, 200);
});
