import express from "express";
import { paymentRows, prizeRow, prizeRows } from "./ledger.js";

const app = express();

// Rupees, as a number or as text such as "1,250.50", to whole paise.
function toPaise(rupees) {
  return Math.round(Number(String(rupees).replaceAll(",", "")) * 100);
}

// "2026-11-14 09:30", India time, to the same moment with its zone. No time yet is null.
function toIso(text) {
  return text === "" ? null : `${text.replace(" ", "T")}:00+05:30`;
}

const toPrize = (row) => ({
  id: row.prize_id,
  athleteName: row.athlete_name,
  eventName: row.event_name,
  amountPaise: toPaise(row.amount),
  givenAt: toIso(row.given_at),
});

const toPayment = (row) => ({
  id: row.PaymentNo,
  prizeId: row.PrizeNo,
  amountPaise: toPaise(row.Rupees),
  paidAt: row.PaidOn === "" ? null : new Date(`${row.PaidOn}+05:30`).toISOString().replace(".000Z", "+05:30"),
});

const send = (res, data) => res.json({ data });
const notFound = (res, message) => res.status(404).json({ error: { code: "not_found", message } });

app.get("/prizes", (req, res) => send(res, prizeRows().map(toPrize)));

app.get("/prizes/:id", (req, res) => {
  const row = prizeRow(Number(req.params.id));
  if (row === undefined) return notFound(res, "There is no such prize");
  send(res, toPrize(row));
});

app.get("/payments", (req, res) => send(res, paymentRows().map(toPayment)));

app.use((req, res) => notFound(res, "There is nothing at this address"));

app.listen(process.env.PORT, () => console.log("The prize desk is open"));
