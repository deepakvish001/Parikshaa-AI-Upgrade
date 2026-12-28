import express from "express";
import { addBooking, findSitting, summaries } from "./book.js";
import { sheetOf } from "./kitchen.js";
import { callNext, queueOf } from "./queue.js";

const app = express();
app.use(express.static("public"));
app.use(express.json());

app.param("sitting", (req, res, next, id) => {
  req.sitting = findSitting(id);
  if (!req.sitting) return res.status(404).json({ error: "No such sitting" });
  next();
});

app.get("/api/sittings", (req, res) => {
  res.json(summaries());
});

app.post("/api/sittings/:sitting/bookings", (req, res) => {
  const { status, error, booking } = addBooking(req.sitting, req.body ?? {});
  if (error) return res.status(status).json({ error });
  res.status(status).json(booking);
});

app.get("/api/sittings/:sitting/queue", (req, res) => {
  res.json(queueOf(req.sitting));
});

app.post("/api/sittings/:sitting/call", (req, res) => {
  const seats = req.body?.seats;
  if (!Number.isInteger(seats) || seats < 1) return res.status(400).json({ error: "How many seats are free?" });
  res.json({ called: callNext(req.sitting, seats) });
});

app.get("/api/sittings/:sitting/sheet", (req, res) => {
  res.json(sheetOf(req.sitting));
});

app.listen(process.env.PORT, () => console.log("The dining hall is open"));
