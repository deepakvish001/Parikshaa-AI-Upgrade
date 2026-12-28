import express from "express";
import { firstStalls } from "./stalls.js";

const app = express();
app.use(express.json());

const stalls = firstStalls.map((stall) => ({ ...stall, visits: 0 }));

app.get("/stalls", (req, res) => {
  res.json(stalls);
});

app.post("/stalls", (req, res) => {
  stalls.push({ ...req.body, visits: 0 });
  res.json({ ok: true });
});

app.get("/stalls/:plate", (req, res) => {
  const stall = stalls.find((one) => one.plate === req.params.plate);
  if (stall === undefined) return res.status(404).json({ error: "No stall with this plate" });
  stall.visits += 1;
  res.json(stall);
});

app.get("/stalls/:plate/remove", (req, res) => {
  const place = stalls.findIndex((one) => one.plate === req.params.plate);
  if (place !== -1) stalls.splice(place, 1);
  res.json({ ok: true });
});

app.listen(process.env.PORT, () => console.log("The stall list is open"));
