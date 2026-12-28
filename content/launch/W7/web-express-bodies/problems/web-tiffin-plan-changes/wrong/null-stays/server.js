import express from "express";
import { fits, plans } from "./plans.js";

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
  const { rotis, rice, note = null } = req.body;
  if (!fits({ rotis, rice, note })) return res.status(400).json({ error: "Send rotis, rice and a note that fit" });
  Object.assign(plan, { rotis, rice, note });
  res.json(plan);
});

app.patch("/plans/:id", (req, res) => {
  const plan = findPlan(req.params.id);
  if (!plan) return res.status(404).json({ error: "No such plan" });
  const rotis = req.body.rotis ?? plan.rotis;
  const rice = req.body.rice ?? plan.rice;
  const note = req.body.note ?? plan.note;
  if (!fits({ rotis, rice, note })) return res.status(400).json({ error: "This change does not fit" });
  Object.assign(plan, { rotis, rice, note });
  res.json(plan);
});

app.listen(process.env.PORT, () => console.log("Annapurna Tiffins is open"));
