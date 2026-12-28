import { Router } from "express";
import { connect } from "../db.js";

export const godown = Router();

function counted(full) {
  if (Number.isInteger(full) && full >= 0) return full;
  throw Object.assign(new Error("How many full cylinders?"), { status: 400 });
}

godown.get("/", async (req, res) => {
  const { client, db } = await connect();
  const { full } = await db.collection("godown").findOne({ _id: "cylinders" });
  await client.close();
  res.json({ full });
});

godown.put("/", async (req, res) => {
  const { client, db } = await connect();
  const full = counted(req.body?.full);
  await db.collection("godown").updateOne({ _id: "cylinders" }, { $set: { full } });
  await client.close();
  res.json({ full });
});
