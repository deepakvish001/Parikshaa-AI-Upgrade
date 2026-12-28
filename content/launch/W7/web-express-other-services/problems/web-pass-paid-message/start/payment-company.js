import { createHmac } from "node:crypto";
import express from "express";
import { now } from "./clock.js";

// The payment company. POST /company/send makes it sign an event and send it to POST /payments/events,
// and answers with what came back. Send {"event": {...}}, or {"text": "..."} for a body written by hand, and if you like
//   times: so many deliveries at the same moment (1)
//   secondsAgo: how old the message is (0)
//   secret: another secret than ours, as a stranger would use
//   swapText: this body is sent in place of the one that was signed
//   shorten: true cuts the signature
//   without: the name of a header that is left out
export const company = express.Router();

company.post("/company/send", express.json(), async (req, res) => {
  const { event, text = JSON.stringify(event), times = 1, secondsAgo = 0 } = req.body;
  const { secret = process.env.PAY_SECRET, swapText = text, shorten = false, without = "" } = req.body;

  const time = String(Math.floor(now() / 1000) - secondsAgo);
  const signature = createHmac("sha256", secret).update(`${time}.${text}`).digest("hex");
  const headers = new Headers({
    "Content-Type": "application/json",
    "X-Timestamp": time,
    "X-Signature": shorten ? signature.slice(0, 10) : signature,
  });
  if (without !== "") headers.delete(without);

  const deliver = async () => {
    const answer = await fetch(`http://localhost:${process.env.PORT}/payments/events`, {
      method: "POST",
      headers,
      body: swapText,
    });
    const body = await answer.text();
    const isJson = answer.headers.get("content-type")?.includes("json");
    return { status: answer.status, body: isJson ? JSON.parse(body) : body };
  };
  res.json(await Promise.all(Array.from({ length: times }, deliver)));
});
