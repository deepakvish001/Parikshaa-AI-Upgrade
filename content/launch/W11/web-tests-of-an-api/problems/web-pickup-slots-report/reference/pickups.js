import { randomUUID } from "node:crypto";
import express from "express";

const PLACES = 2;
const TEN_MINUTES = 10 * 60 * 1000;

const isAlive = (hold) => hold.confirmed || Date.now() - hold.since < TEN_MINUTES;

export function createApp(store) {
  const app = express();
  app.use(express.json());

  // Changes go one after another: each begins when the one before it is written.
  let last = Promise.resolve();
  function inTurn(change) {
    const mine = last.then(change);
    last = mine.catch(() => {});
    return mine;
  }

  const holdsAt = async (time) => (await store.read(time)).filter(isAlive);

  app.get("/slots/:time", async (req, res) => {
    const { time } = req.params;
    const holds = await holdsAt(time);
    res.json({ time, free: PLACES - holds.length });
  });

  app.post("/slots/:time/holds", async (req, res) => {
    const { time } = req.params;
    const hold = { id: randomUUID(), name: req.body.name, since: Date.now(), confirmed: false };

    const taken = await inTurn(async () => {
      const holds = await holdsAt(time);
      if (holds.length >= PLACES) return false;
      await store.write(time, [...holds, hold]);
      return true;
    });

    if (!taken) return res.status(409).json({ error: "this slot is full" });
    res.status(201).json({ id: hold.id, time, name: hold.name });
  });

  app.post("/slots/:time/holds/:id/confirm", async (req, res) => {
    const { time, id } = req.params;

    const hold = await inTurn(async () => {
      const holds = await holdsAt(time);
      const found = holds.find((one) => one.id === id);
      if (!found) return undefined;
      found.confirmed = true;
      await store.write(time, holds);
      return found;
    });

    if (!hold) return res.status(410).json({ error: "this hold is over" });
    res.json({ id, time, name: hold.name });
  });

  return app;
}
