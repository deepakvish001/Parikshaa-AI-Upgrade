import { Router } from "express";
import { findCustomer, setPin } from "./customers.js";
import { closeLinksOf, consumerOf, makeLink } from "./links.js";
import { closeSessionsOf } from "./sessions.js";
import { sendLink } from "./sms.js";

const pins = Router();

// The answer is the same for a number we do not know, so nobody can find out who our customers are.
pins.post("/forgot", (req, res) => {
  const customer = findCustomer(req.body?.consumer);
  if (customer !== undefined) sendLink(customer.phone, makeLink(customer.consumer));
  res.status(202).json({ message: "If this number is with us, an SMS is on its way" });
});

pins.post("/reset", (req, res) => {
  const { token, pin } = req.body ?? {};
  const consumer = consumerOf(token);
  if (consumer === null) return res.status(410).json({ error: "This link no longer works" });
  if (typeof pin !== "string" || !/^\d{4}$/.test(pin)) {
    return res.status(400).json({ error: "A pin is four digits" });
  }
  setPin(consumer, pin);
  closeLinksOf(consumer);
  closeSessionsOf(consumer);
  res.status(204).end();
});

export default pins;
