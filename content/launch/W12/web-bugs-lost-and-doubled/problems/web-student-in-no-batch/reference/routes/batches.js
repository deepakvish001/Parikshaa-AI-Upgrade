import { Router } from "express";
import { allBatches, findBatch, saveNotice } from "../data/batches.js";
import { db } from "../data/db.js";
import { fitsTheBoard } from "../lib/office.js";

export const batches = Router();

batches.get("/", async (req, res) => {
  const list = await db.collection("students").find().toArray();
  const nameOf = new Map(list.map(({ roll, name }) => [roll, name]));
  res.json((await allBatches()).map(({ _id, rolls, ...batch }) => ({
    id: _id,
    ...batch,
    students: rolls.map((roll) => ({ roll, name: nameOf.get(roll) })),
  })));
});

batches.patch("/:id", async (req, res) => {
  const { notice, version } = req.body;
  if (typeof notice !== "string" || !(await fitsTheBoard(notice))) {
    return res.status(400).json({ error: "A notice has 1 to 120 letters" });
  }
  const batch = await saveNotice(req.params.id, notice, version);
  if (!batch) {
    const now = await findBatch(req.params.id);
    if (!now) return res.status(404).json({ error: "No such batch" });
    return res.status(409).json({
      error: "Somebody saved this notice before you. Reload the page to read it.",
      notice: now.notice,
      version: now.version,
    });
  }
  res.json({ id: batch._id, notice: batch.notice, version: batch.version });
});
