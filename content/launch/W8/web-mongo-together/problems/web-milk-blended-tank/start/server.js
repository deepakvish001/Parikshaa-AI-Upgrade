import express from "express";
import { findTank, pour } from "./tanks.js";

const app = express();
app.use(express.json());

// The database keeps the fat as it was worked out; an answer shows it with at most two decimals.
const shown = (tank) => ({ ...tank, fat: Math.round(tank.fat * 100) / 100 });

app.get("/tanks/:id", async (req, res) => {
  const tank = await findTank(req.params.id);
  if (!tank) return res.status(404).json({ error: "no such tank" });
  res.json(shown(tank));
});

app.post("/tanks/:id/pours", async (req, res) => {
  const { litres, fat } = req.body ?? {};
  if (!(litres > 0) || !(fat > 0)) return res.status(400).json({ error: "litres and fat must be above 0" });

  const tank = await pour(req.params.id, { litres, fat });
  if (!tank) return res.status(404).json({ error: "no such tank" });
  res.status(201).json(shown(tank));
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: err.message });
});

app.listen(process.env.PORT);
