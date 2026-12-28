import { Router } from "express";
import { findStudent, remarks as list, today } from "../data/diary.js";

export const remarks = Router();

async function readBody(req) {
  let body = "";
  for await (const piece of req.setEncoding("utf8")) body += piece;
  try {
    return JSON.parse(body);
  } catch {
    return {};
  }
}

remarks.get("/", (req, res) => {
  res.json(list.toReversed());
});

remarks.post("/:roll", async (req, res) => {
  const student = findStudent(req.params.roll);
  if (!student) {
    return res.status(404).json({ error: "No student with this roll number" });
  }
  const { text = "", call = false } = await readBody(req);
  const remark = { id: list.length + 1, date: today, roll: student.roll, text: String(text).trim(), call };
  list.push(remark);
  res.status(201).json(remark);
});
