import express from "express";
import { billFor } from "./bill.js";
import { calendar, income } from "./month.js";
import { slipFor } from "./slip.js";
import { allStays, checkOut, findStay } from "./stays.js";

const app = express();
app.use(express.json());
app.use(express.static("public"));

app.param("id", (req, res, next, id) => {
  req.stay = findStay(id);
  if (!req.stay) return res.status(404).json({ error: "No such stay" });
  next();
});

app.param("month", (req, res, next, month) => {
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) return res.status(400).json({ error: "A month looks like 2026-10" });
  next();
});

app.get("/api/stays", (req, res) => {
  res.json(allStays().map(({ id, guest, room, in: from, out, leftAt }) => ({ id, guest, room, in: from, out, leftAt })));
});

app.get("/api/stays/:id/bill", (req, res) => {
  res.json(billFor(req.stay));
});

app.get("/api/stays/:id/slip", (req, res) => {
  res.type("text/plain").send(slipFor(billFor({ ...req.stay, leftAt: req.stay.leftAt?.padStart(5, "0") ?? null })));
});

app.post("/api/stays/:id/checkout", (req, res) => {
  const refused = checkOut(req.stay, req.body ?? {});
  if (refused) return res.status(refused.status).json({ error: refused.error });
  res.json(billFor(req.stay));
});

app.get("/api/calendar/:month", (req, res) => {
  res.json(calendar(req.params.month));
});

app.get("/api/income/:month", (req, res) => {
  res.json(income(req.params.month));
});

app.listen(process.env.PORT, () => console.log("Devrai House is open"));
