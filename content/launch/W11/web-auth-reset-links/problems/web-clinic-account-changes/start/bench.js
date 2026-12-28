import { setTimeout as wait } from "node:timers/promises";
import express from "express";

// Only for this exercise: a clock that a check can move, and the letters that would have been sent.
let time = Date.parse("2027-01-11T10:00:00+05:30");
const letters = [];

/** The time now, in milliseconds. Use it instead of Date.now(). */
export const now = () => time;

/** Sends a letter: { to, subject, link }. A letter that only tells something has no link. */
export async function sendLetter({ to, subject, link = null }) {
  letters.push({ to, subject, link });
}

/** The token as the browser would read it from the link, or null. */
function tokenIn(link) {
  return link !== null && URL.canParse(link) ? new URL(link).searchParams.get("token") : null;
}

export const bench = express.Router();

// {"add": 60} moves the clock by 60 seconds.
bench.post("/bench/clock", (req, res) => {
  time += Number(req.body.add) * 1000;
  res.json({ now: new Date(time + 330 * 60_000).toISOString().replace("Z", "+05:30") });
});

// All letters, newest last; /bench/outbox?to=farida@post.example shows those to one address.
bench.get("/bench/outbox", async (req, res) => {
  await wait(60); // the post takes a moment
  const shown = letters.filter((l) => req.query.to === undefined || l.to === req.query.to);
  res.json(shown.map((l) => ({ ...l, token: tokenIn(l.link), tokenLength: tokenIn(l.link)?.length ?? 0 })));
});
