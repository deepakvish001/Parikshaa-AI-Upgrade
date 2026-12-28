import { Router } from "express";
import { allDishes, renameDish } from "../data/store.js";

export const menu = Router();

const view = ({ _id, name, rate }) => ({ id: _id, name, rate });

menu.get("/", async (req, res) => {
  res.json((await allDishes()).map(view));
});

menu.patch("/:id", async (req, res) => {
  const name = req.body.name?.trim();
  if (!name) return res.status(400).json({ error: "A dish needs a name" });
  const dish = await renameDish(req.params.id, name);
  if (!dish) return res.status(404).json({ error: "No such dish" });
  res.json(view(dish));
});
