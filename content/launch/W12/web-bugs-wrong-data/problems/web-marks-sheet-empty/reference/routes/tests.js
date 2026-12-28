import { Router } from "express";
import { db, findById } from "../data/db.js";
import { marksOfTest, saveMark } from "../data/marks.js";

export const tests = Router();

tests.get("/", async (req, res) => {
  const list = await db.collection("tests").find().sort({ date: 1 }).toArray();
  res.json(list.map(({ _id, title, date, outOf }) => ({ id: _id, title, date, outOf })));
});

tests.param("id", async (req, res, next, id) => {
  req.test = await findById("tests", id);
  if (!req.test) return res.status(404).json({ error: "No such test" });
  next();
});

tests.get("/:id", async (req, res) => {
  const { _id, title, date, outOf } = req.test;
  res.json({ title, date, outOf, marks: await marksOfTest(_id) });
});

tests.post("/:id/marks", async (req, res) => {
  const { student, marks } = req.body;
  const { _id, outOf } = req.test;
  if (!Number.isInteger(marks) || marks < 0 || marks > outOf) {
    return res.status(400).json({ error: `Marks go from 0 to ${outOf}` });
  }
  const found = await findById("students", student);
  if (!found) return res.status(404).json({ error: "No such student" });
  await saveMark(_id, found._id, marks);
  res.status(201).json({ roll: found.roll, name: found.name, marks });
});
