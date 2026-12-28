import express from "express";
import { meter } from "./db.js";
import { addReading, hoursOf, oneHour } from "./readings.js";

const app = express();
app.use(express.json());

app.get("/meter", (req, res) => res.json(meter));
app.use((req, res, next) => {
  meter.trips = 0;
  next();
});

app.post("/readings", async (req, res) => {
  await addReading(req.body);
  res.status(201).json({ saved: true });
});

app.get("/benches/:bench/hours", async (req, res) => res.json(await hoursOf(req.params.bench, req.query.day)));

app.get("/benches/:bench/hours/:hour", async (req, res) => {
  const hour = await oneHour(req.params.bench, req.params.hour);
  if (hour) res.json(hour);
  else res.status(404).json({ error: "No readings in this hour" });
});

app.listen(process.env.PORT, () => console.log("The test bench is on"));
