import express from "express";
import { findHeat } from "./heats.js";

const app = express();
app.use(express.json());

app.get("/heats/:id", (req, res) => {
  const heat = findHeat(req.params.id);
  if (heat === undefined) return res.status(404).json({ error: "No such heat" });
  res.json(heat);
});

app.patch("/heats/:id", (req, res) => {
  const heat = findHeat(req.params.id);
  if (heat === undefined) return res.status(404).json({ error: "No such heat" });
  heat.status = req.body.status;
  res.json(heat);
});

app.post("/cancelHeat", (req, res) => {
  const heat = findHeat(req.query.id);
  if (heat !== undefined) heat.status = "cancelled";
  res.json({ ok: true });
});

app.listen(process.env.PORT, () => console.log("The track office is open"));
