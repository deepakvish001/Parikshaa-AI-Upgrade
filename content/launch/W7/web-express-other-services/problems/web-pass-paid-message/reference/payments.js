import { createHmac, timingSafeEqual } from "node:crypto";
import express from "express";
import { now } from "./clock.js";
import { addDays } from "./passes.js";

const MAX_AGE = 300; // seconds
export const payments = express.Router();

// Signed by the company over the bytes it sent, and not too long ago?
function isFromCompany(req) {
  const time = req.get("X-Timestamp") ?? "";
  const sent = Buffer.from(req.get("X-Signature") ?? "");
  const right = Buffer.from(
    createHmac("sha256", process.env.PAY_SECRET).update(`${time}.`).update(req.body ?? "").digest("hex"),
  );
  if (sent.length !== right.length || !timingSafeEqual(sent, right)) return false;
  return Math.abs(now() / 1000 - Number(time)) <= MAX_AGE;
}

// For each event id the promise of its work, so that a second delivery waits for the first.
const done = new Map();
function once(id, work) {
  if (!done.has(id)) {
    const mine = work();
    done.set(id, mine);
    // What failed may come again.
    mine.catch(() => done.delete(id));
  }
  return done.get(id);
}

payments.post("/payments/events", express.raw({ type: "*/*" }), async (req, res) => {
  if (!isFromCompany(req)) return res.status(401).json({ error: "Not from the payment company" });
  const { id, type, data } = JSON.parse(req.body);
  if (type === "pass.paid") await once(id, () => addDays(data.pass, data.days));
  res.json({ received: true });
});
