import express from "express";
import { paymentRows, prizeRow, prizeRows } from "./ledger.js";

const app = express();

app.get("/prizes", (req, res) => {
  res.json(prizeRows());
});

app.get("/prizes/:id", (req, res) => {
  const row = prizeRow(Number(req.params.id));
  if (row === undefined) return res.json({ success: false, msg: "prize not found" });
  res.json({
    success: true,
    prize: { Id: row.prize_id, Athlete: row.athlete_name, Event: row.event_name, Rs: parseFloat(row.amount), Date: new Date(row.given_at) },
  });
});

app.get("/payments", (req, res) => {
  const rows = paymentRows();
  res.json({ Payments: rows, Total: rows.length });
});

app.listen(process.env.PORT, () => console.log("The prize desk is open"));
