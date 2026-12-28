import { Router } from "express";
import { withDb } from "../db.js";

export const consumers = Router();

consumers.get("/:no", (req, res) => withDb(async (db) => {
  const consumer = await db.collection("consumers").findOne({ _id: req.params.no });
  if (!consumer) return res.status(404).json({ error: "No such consumer" });

  const { _id: no, name, street, last, booked } = consumer;
  res.json({ no, name, street, last, booked });
}));
