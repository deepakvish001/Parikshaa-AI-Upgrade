import { setTimeout as wait } from "node:timers/promises";
import express from "express";

// Only for this exercise. No real letter is sent: each one is kept here, and GET /bench/outbox shows them.
const letters = [];

/** Sends a letter: { to, subject, link }. */
export async function sendLetter({ to, subject, link }) {
  letters.push({ to, subject, link });
}

/** The token as the browser would read it from the link, or null. */
function tokenIn(link) {
  return URL.canParse(link) ? new URL(link).searchParams.get("token") : null;
}

export const bench = express.Router();

// All letters, newest last.
bench.get("/bench/outbox", async (req, res) => {
  await wait(50); // the post takes a moment
  res.json(letters.map((l) => ({ ...l, token: tokenIn(l.link), tokenLength: tokenIn(l.link)?.length ?? 0 })));
});
