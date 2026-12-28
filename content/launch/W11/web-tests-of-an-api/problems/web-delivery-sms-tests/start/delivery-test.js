import assert from "node:assert/strict";
import { once } from "node:events";
import { test } from "node:test";
import { createApp } from "./app.js";
import { sms } from "./sms.js";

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

test("a parcel is delivered", async (t) => {
  const desk = await openDesk(t, sms);
  const answer = await desk.deliver("MDU-41", "Meena");
  assert.equal(answer.status, 200);
});
