import { randomUUID } from "node:crypto";
import express from "express";

const PLACES = 2;
const TEN_MINUTES = 10 * 60 * 1000;

const isAlive = (hold) => hold.confirmed || Date.now() - hold.since < TEN_MINUTES;

export function createApp(store) {
  const app = express();
  app.use(express.json());

  const busy = new Set();

  const holdsAt = async (time) => (await store.read(time)).filter(isAlive);

  app.get("/slots/:time", async (req, res) => {
    const { time } = req.params;
    const holds = await holdsAt(time);
    res.json({ time, free: PLACES - holds.length });
  });

  app.post("/slots/:time/holds", async (req, res) => {
    const { time } = req.params;
    if (busy.has(time)) return res.status(409).json({ error: "this slot is full" });

    busy.add(time);
    try {
      const holds = await holdsAt(time);
      if (holds.length >= PLACES) return res.status(409).json({ error: "this slot is full" });

      const hold = { id: randomUUID(), name: req.body.name, since: Date.now(), confirmed: false };
      await store.write(time, [...holds, hold]);
      res.status(201).json({ id: hold.id, time, name: hold.name });
    } finally {
      busy.delete(time);
    }
  });

  app.post("/slots/:time/holds/:id/confirm", async (req, res) => {
    const { time, id } = req.params;
    const holds = await holdsAt(time);
    const hold = holds.find((one) => one.id === id);
    if (!hold) return res.status(410).json({ error: "this hold is over" });

    hold.confirmed = true;
    await store.write(time, holds);
    res.json({ id, time, name: hold.name });
  });

  return app;
}
