import { Router } from "express";
import { withDb } from "../db.js";

export const godown = Router();

function counted(full) {
  if (Number.isInteger(full) && full >= 0) return full;
  throw Object.assign(new Error("How many full cylinders?"), { status: 400 });
}

godown.get("/", (req, res) => withDb(async (db) => {
  const { full } = await db.collection("godown").findOne({ _id: "cylinders" });
  res.json({ full });
}));

godown.put("/", (req, res) => withDb(async (db) => {
  const full = counted(req.body?.full);
  await db.collection("godown").updateOne({ _id: "cylinders" }, { $set: { full } });
  res.json({ full });
}));
