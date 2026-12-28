import express from "express";
import { lastId, pauses } from "./pauses.js";

const app = express();
app.use(express.json());

let last = lastId;

app.get("/pauses", (req, res) => {
  res.json(pauses);
});

app.post("/pauses", (req, res) => {
  const { customer, date } = req.body;
  last += 1;
  const pause = { id: last, customer, date };
  pauses.push(pause);
  res.status(201).json(pause);
});

app.delete("/pauses/:id", (req, res) => {
  const index = pauses.findIndex((p) => String(p.id) === req.params.id);
  const [pause] = pauses.splice(index, 1);
  if (!pause) return res.status(404).json({ error: "No such pause" });
  res.status(204).end();
});

app.listen(process.env.PORT, () => console.log("Annapurna Tiffins is open"));
