import { Router } from "express";
import { findStudent, remarks as list, today } from "../data/diary.js";

export const remarks = Router();

remarks.get("/", (req, res) => {
  res.json(list.toReversed());
});

remarks.post("/:roll", (req, res) => {
  const student = findStudent(req.params.roll);
  if (!student) {
    return res.status(404).json({ error: "No student with this roll number" });
  }
  const { text = "", call = false } = req.body ?? {};
  if (!text.trim()) {
    return res.status(400).json({ error: "Please write a remark" });
  }
  const remark = { id: list.length + 1, date: today, roll: student.roll, text: String(text).trim(), call };
  list.push(remark);
  res.status(201).json(remark);
});
