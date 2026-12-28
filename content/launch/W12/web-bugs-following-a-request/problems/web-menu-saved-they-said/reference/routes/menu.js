import { Router } from "express";
import { add, all, changeRate, findByName } from "../data/menu.js";
import { problemWithDish, problemWithRate } from "../lib/rules.js";

export const menu = Router();

menu.get("/", async (req, res) => {
  res.json(await all());
});

menu.post("/", async (req, res) => {
  const { dish, kind, rate } = req.body ?? {};
  const problem = problemWithDish({ dish, kind, rate });
  if (problem) return res.status(400).json({ error: problem });
  const same = await findByName(dish);
  if (same) return res.status(409).json({ error: `${same.dish} is on the menu already` });
  res.status(201).json(await add({ dish: dish.trim(), kind, rate }));
});

menu.patch("/:id", async (req, res) => {
  const problem = problemWithRate(req.body?.rate);
  if (problem) return res.status(400).json({ error: problem });
  const changed = await changeRate(Number(req.params.id), req.body.rate);
  if (!changed) return res.status(404).json({ error: "No such dish" });
  res.json(changed);
});
