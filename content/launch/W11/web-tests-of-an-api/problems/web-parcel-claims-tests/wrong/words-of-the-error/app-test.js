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

const makeClaim = async () => (await ask("POST", "/claims", CUSTOMER, { slip: "MDU-51", rupees: 800 })).body;
const allClaims = async () => (await ask("GET", "/claims", STAFF)).body;

for (const [who, token] of [["no token", undefined], ["a token of nobody", "phone-of-nobody"]]) {
  test(`with ${who} every request is refused with 401`, async () => {
    const { id } = await makeClaim();
    const before = await allClaims();
    assert.equal((await ask("GET", "/claims", token)).status, 401);
    assert.equal((await ask("POST", "/claims", token, { slip: "MDU-52", rupees: 300 })).status, 401);
    assert.equal((await ask("POST", `/claims/${id}/pay`, token)).status, 401);
    assert.deepEqual(await allClaims(), before);
  });
}

test("a customer may not read all claims", async () => {
  assert.equal((await ask("GET", "/claims", CUSTOMER)).status, 403);
});

test("a customer may not pay a claim, and it stays open", async () => {
  const { id } = await makeClaim();
  const refused = await ask("POST", `/claims/${id}/pay`, CUSTOMER);
  assert.deepEqual(refused, { status: 403, body: { error: "Only for staff" } });
  const [claim] = await allClaims();
  assert.equal(claim.status, "open");
});

test("a claim that is not there cannot be paid", async () => {
  await makeClaim();
  const before = await allClaims();
  assert.equal((await ask("POST", "/claims/nobody/pay", STAFF)).status, 404);
  assert.deepEqual(await allClaims(), before);
});

for (const rupees of [0, 5001, 99.5, "800", undefined]) {
  test(`a claim of ${JSON.stringify(rupees)} rupees is refused and not kept`, async () => {
    assert.equal((await ask("POST", "/claims", CUSTOMER, { slip: "MDU-51", rupees })).status, 400);
    assert.deepEqual(await allClaims(), []);
  });
}
