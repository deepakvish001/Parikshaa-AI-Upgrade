import { Router } from "express";
import { connect } from "../db.js";

export const consumers = Router();

consumers.get("/:no", async (req, res) => {
  const { client, db } = await connect();
  const consumer = await db.collection("consumers").findOne({ _id: req.params.no });
  if (!consumer) return res.status(404).json({ error: "No such consumer" });

  await client.close();
  const { _id: no, name, street, last, booked } = consumer;
  res.json({ no, name, street, last, booked });
});
