import { setTimeout as wait } from "node:timers/promises";
import express from "express";

// Only for this exercise: a clock that a check can move, and the messages that would have been sent.
let time = Date.parse("2027-01-11T10:00:00+05:30");
const messages = [];

/** The time now, in milliseconds. Use it instead of Date.now(). */
export const now = () => time;

/** Sends an SMS with a code: { to, code }. */
export async function sendSms({ to, code }) {
  messages.push({ to, text: `${code} is your code for Neem Tree Clinic. Tell it to nobody.`, code });
}

export const bench = express.Router();

// {"add": 60} moves the clock by 60 seconds.
bench.post("/bench/clock", (req, res) => {
  time += Number(req.body.add) * 1000;
  res.json({ now: new Date(time + 330 * 60_000).toISOString().replace("Z", "+05:30") });
});

// All messages, newest last.
bench.get("/bench/outbox", async (req, res) => {
  await wait(100); // the network takes a moment
  res.json(messages);
});
