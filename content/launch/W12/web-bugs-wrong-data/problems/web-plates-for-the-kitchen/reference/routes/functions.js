import { Router } from "express";
import { inCookingOrder } from "../lib/board.js";
import { isCount } from "../lib/count.js";
import { readAll, writeAll } from "../data/functions.js";

export const functions = Router();

const badCount = (res) => res.status(400).json({ error: "Plates must be a whole number from 1 to 5000" });

functions.get("/", async (req, res) => {
  res.json(inCookingOrder(await readAll()));
});

functions.post("/", async (req, res) => {
  const { name, hall, plates } = req.body ?? {};
  if (!name?.trim() || !hall?.trim()) {
    return res.status(400).json({ error: "Name and hall are needed" });
  }
  if (!isCount(plates)) return badCount(res);
  const list = await readAll();
  const added = { id: list.length + 1, name: name.trim(), hall: hall.trim(), plates: Number(plates) };
  await writeAll([...list, added]);
  res.status(201).json(added);
});

functions.post("/:id/more", async (req, res) => {
  const { plates } = req.body ?? {};
  if (!isCount(plates)) return badCount(res);
  const list = await readAll();
  const found = list.find((one) => one.id === Number(req.params.id));
  if (!found) {
    return res.status(404).json({ error: "No function with this number" });
  }
  found.plates += Number(plates);
  await writeAll(list);
  res.json(found);
});
