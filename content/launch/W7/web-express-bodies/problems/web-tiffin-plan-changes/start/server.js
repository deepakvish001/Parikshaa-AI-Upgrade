import express from "express";
import { plans } from "./plans.js";

const app = express();
app.use(express.json());

const findPlan = (id) => plans.find((p) => String(p.id) === id);

app.get("/plans/:id", (req, res) => {
  const plan = findPlan(req.params.id);
  if (!plan) return res.status(404).json({ error: "No such plan" });
  res.json(plan);
});

app.put("/plans/:id", (req, res) => {
  const plan = findPlan(req.params.id);
  if (!plan) return res.status(404).json({ error: "No such plan" });
  Object.assign(plan, req.body);
  res.json(plan);
});

app.listen(process.env.PORT, () => console.log("Annapurna Tiffins is open"));
