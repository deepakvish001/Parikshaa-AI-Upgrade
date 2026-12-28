import express from "express";
import { findTank, pour } from "./tanks.js";

const app = express();
app.use(express.json());

app.get("/tanks/:id", async (req, res) => {
  const tank = await findTank(req.params.id);
  if (!tank) return res.status(404).json({ error: "no such tank" });
  res.json(tank);
});

app.post("/tanks/:id/pours", async (req, res) => {
  const litres = req.body?.litres;
  if (typeof litres !== "number" || litres <= 0) return res.status(400).json({ error: "litres must be a number above 0" });

  const { result, tank } = await pour(req.params.id, litres);
  if (result === "no such tank") return res.status(404).json({ error: result });
  if (result === "no room") return res.status(409).json({ error: result });
  res.json(tank);
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: err.message });
});

app.listen(process.env.PORT);
