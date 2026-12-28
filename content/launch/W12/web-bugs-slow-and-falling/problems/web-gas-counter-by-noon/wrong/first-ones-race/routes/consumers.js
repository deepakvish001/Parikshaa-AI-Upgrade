import { Router } from "express";
import { getDb } from "../db.js";

export const consumers = Router();

consumers.get("/:no", async (req, res) => {
  const db = await getDb();
  const consumer = await db.collection("consumers").findOne({ _id: req.params.no });
  if (!consumer) return res.status(404).json({ error: "No such consumer" });

  const { _id: no, name, street, last, booked } = consumer;
  res.json({ no, name, street, last, booked });
});
