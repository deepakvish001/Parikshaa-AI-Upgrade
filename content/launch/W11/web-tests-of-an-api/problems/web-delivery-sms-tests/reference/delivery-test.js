import assert from "node:assert/strict";
import { once } from "node:events";
import { mock, test } from "node:test";
import { createApp } from "./app.js";

async function openDesk(t, sms) {
  const server = createApp({ sms }).listen(0);
  t.after(() => server.close());
  await once(server, "listening");
  const address = `http://localhost:${server.address().port}`;

  return {
    deliver: (slip, receivedBy) =>
      fetch(`${address}/parcels/${slip}/delivered`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ receivedBy }),
      }),
    look: (slip) => fetch(`${address}/parcels/${slip}`),
  };
}

test("the sender gets one SMS about a delivery", async (t) => {
  const send = mock.fn(async () => {});
  const desk = await openDesk(t, { send });
  const answer = await desk.deliver("MDU-42", "Meena");

  assert.equal(answer.status, 200);
  const { slip, status, smsSent } = await answer.json();
  assert.deepEqual({ slip, status, smsSent }, { slip: "MDU-42", status: "delivered", smsSent: true });
  assert.equal(send.mock.callCount(), 1);
  assert.deepEqual(send.mock.calls[0].arguments, ["90000 00042", "MDU-42 was given to Meena"]);
});

test("nobody is told about a delivery that is refused", async (t) => {
  const send = mock.fn(async () => {});
  const desk = await openDesk(t, { send });

  assert.equal((await desk.deliver("MDU-41", "")).status, 400);
  assert.equal((await desk.deliver("MDU-99", "Meena")).status, 404);
  assert.equal(send.mock.callCount(), 0);
  assert.equal((await (await desk.look("MDU-41")).json()).status, "on the way");
});

test("a second report of the same delivery sends no second SMS", async (t) => {
  const send = mock.fn(async () => {});
  const desk = await openDesk(t, { send });
  await desk.deliver("MDU-41", "Meena");

  assert.equal((await desk.deliver("MDU-41", "Meena")).status, 409);
  assert.equal(send.mock.callCount(), 1);
});

test("a delivery stands when the SMS service fails", async (t) => {
  const send = mock.fn(async () => {
    throw new Error("the SMS service is down");
  });
  const desk = await openDesk(t, { send });
  const answer = await desk.deliver("MDU-41", "Meena");

  assert.equal(answer.status, 200);
  assert.equal((await answer.json()).smsSent, false);
  assert.equal((await (await desk.look("MDU-41")).json()).status, "delivered");
});
