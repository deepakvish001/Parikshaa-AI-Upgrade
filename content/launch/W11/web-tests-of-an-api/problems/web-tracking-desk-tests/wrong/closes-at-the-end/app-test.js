import assert from "node:assert/strict";
import { once } from "node:events";
import { test } from "node:test";
import { createApp } from "./app.js";

async function openDesk() {
  const server = createApp().listen(0);
  await once(server, "listening");
  return { server, desk: `http://localhost:${server.address().port}` };
}

const bookParcel = (desk) =>
  fetch(`${desk}/parcels`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ to: "Thrissur", grams: 750 }),
  });

test("a booking answers 201 with the parcel and its address", async () => {
  const { server, desk } = await openDesk();
  const answer = await bookParcel(desk);
  const { id, to, grams, status } = await answer.json();
  assert.equal(answer.status, 201);
  assert.equal(typeof id, "string");
  assert.deepEqual({ to, grams, status }, { to: "Thrissur", grams: 750, status: "booked" });
  assert.equal(answer.headers.get("location"), `/parcels/${id}`);
  server.close();
});

test("the address gives the booked parcel", async () => {
  const { server, desk } = await openDesk();
  const booked = await (await bookParcel(desk)).json();
  const answer = await fetch(`${desk}/parcels/${booked.id}`);
  const { id, to, grams, status } = await answer.json();
  assert.equal(answer.status, 200);
  assert.deepEqual({ id, to, grams, status }, { id: booked.id, to: "Thrissur", grams: 750, status: "booked" });
  server.close();
});

test("the slip is plain text", async () => {
  const { server, desk } = await openDesk();
  const { id } = await (await bookParcel(desk)).json();
  const answer = await fetch(`${desk}/parcels/${id}/slip`);
  assert.equal(answer.status, 200);
  assert.match(answer.headers.get("content-type"), /^text\/plain/);
  assert.equal(await answer.text(), `${id} to Thrissur`);
  server.close();
});
