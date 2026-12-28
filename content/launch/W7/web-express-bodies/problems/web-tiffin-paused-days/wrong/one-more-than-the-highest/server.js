import express from "express";
import { pauses } from "./pauses.js";

const app = express();
app.use(express.json());

app.get("/pauses", (req, res) => {
  res.json(pauses);
});

app.post("/pauses", (req, res) => {
  const { customer, date } = req.body;
  const id = Math.max(0, ...pauses.map((p) => p.id)) + 1;
  const pause = { id, customer, date };
  pauses.push(pause);
  res.status(201).json(pause);
});

app.delete("/pauses/:id", (req, res) => {
  const index = pauses.findIndex((p) => String(p.id) === req.params.id);
  if (index === -1) return res.status(404).json({ error: "No such pause" });
  pauses.splice(index, 1);
  res.status(204).end();
});

app.listen(process.env.PORT, () => console.log("Annapurna Tiffins is open"));
