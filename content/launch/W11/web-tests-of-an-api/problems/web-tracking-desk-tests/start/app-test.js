import assert from "node:assert/strict";
import { once } from "node:events";
import { test } from "node:test";
import { createApp } from "./app.js";

test("a parcel can be booked", async () => {
  // Port 0 asks the computer for any port that is free.
  const server = createApp().listen(0);
  await once(server, "listening");
  const { port } = server.address();

  const answer = await fetch(`http://localhost:${port}/parcels`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ to: "Thrissur", grams: 750 }),
  });
  assert.ok(answer.ok);

  server.close();
});
