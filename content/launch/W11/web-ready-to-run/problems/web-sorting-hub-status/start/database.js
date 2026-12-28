import { Router } from "express";
import { setTimeout as wait } from "node:timers/promises";

// The hub's database. At night it can be late, and it can go away for a while.
let up = process.env.DATABASE_AT_START !== "away";
let connected = false;
let arrive;
const arrival = new Promise((resolve) => (arrive = resolve));
if (up) arrive();

async function answer(value) {
  await wait(10);
  if (!up || !connected) throw new Error("no answer from postgres://sorter:night-owl-6@10.2.0.4/hub");
  return value;
}

export const database = {
  /** Call it once. It resolves when the database is there, however long that takes. */
  async connect() {
    await arrival;
    connected = true;
  },
  /** Resolves when the database answers now, rejects when it does not. */
  ping: () => answer(),
  belts: () =>
    answer([
      { belt: 1, town: "Nagpur", parcels: 212 },
      { belt: 2, town: "Wardha", parcels: 87 },
    ]),
};

// For rehearsals: take the database away, and bring it back.
export const rehearsal = Router();
rehearsal.post("/rehearsal/away", (req, res) => {
  up = false;
  res.status(204).end();
});
rehearsal.post("/rehearsal/back", (req, res) => {
  up = true;
  arrive();
  res.status(204).end();
});
