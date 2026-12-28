import { Router } from "express";
import { BATCHES, addStudent } from "../data/register.js";
import { forget, listOf } from "../lib/lists.js";

export const batches = Router();

batches.get("/", (req, res) => {
  res.json(BATCHES);
});

batches.param("id", (req, res, next, id) => {
  if (!BATCHES.some((batch) => batch.id === id)) return res.status(404).json({ error: "No such batch" });
  next();
});

batches.get("/:id/students", async (req, res) => {
  const list = await listOf(req.params.id);
  res.json(list.map(({ roll, name }) => ({ roll, name })));
});

batches.post("/:id/students", async (req, res) => {
  const name = req.body?.name?.trim();
  if (!name) return res.status(400).json({ error: "The student needs a name" });
  const student = await addStudent(name, req.params.id);
  forget(req.params.id);
  res.status(201).json(student);
});
