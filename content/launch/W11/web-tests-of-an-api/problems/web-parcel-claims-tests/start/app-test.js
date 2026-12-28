import assert from "node:assert/strict";
import { once } from "node:events";
import { afterEach, beforeEach, test } from "node:test";
import { createApp } from "./app.js";

const CUSTOMER = "phone-of-asha";
const STAFF = "desk-of-meena";

let server;

beforeEach(async () => {
  server = createApp().listen(0);
  await once(server, "listening");
});

afterEach(() => server.close());

// ask("POST", "/claims", CUSTOMER, { slip: "MDU-51", rupees: 800 }) gives { status, body }.
async function ask(method, path, token, data) {
  const headers = { "content-type": "application/json" };
  if (token !== undefined) headers.authorization = `Bearer ${token}`;
  const answer = await fetch(`http://localhost:${server.address().port}${path}`, {
    method,
    headers,
    body: JSON.stringify(data),
  });
  return { status: answer.status, body: await answer.json() };
}

test("a customer makes a claim and the staff pay it", async () => {
  const made = await ask("POST", "/claims", CUSTOMER, { slip: "MDU-51", rupees: 800 });
  assert.equal(made.status, 201);
  const paid = await ask("POST", `/claims/${made.body.id}/pay`, STAFF);
  assert.equal(paid.body.status, "paid");
});
