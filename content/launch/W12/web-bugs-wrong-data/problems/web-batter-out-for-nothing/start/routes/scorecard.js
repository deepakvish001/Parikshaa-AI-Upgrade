import { Router } from "express";
import { battingOrder, bestThree, change, find, match } from "../data/innings.js";
import { toRow } from "../lib/row.js";

export const scorecard = Router();

scorecard.get("/scorecard", (req, res) => {
  const batters = battingOrder();
  const total = batters.reduce((sum, batter) => sum + batter.runs, 0);
  res.json({ match, total, batters: batters.map(toRow) });
});

scorecard.get("/top", (req, res) => {
  res.json(bestThree().map(({ name, runs }) => ({ name, runs })));
});

scorecard.patch("/players/:id", (req, res) => {
  const batter = find(Number(req.params.id));
  if (!batter) {
    return res.status(404).json({ error: "No batter with this shirt number" });
  }
  const { runs, remark } = req.body ?? {};
  if (runs !== undefined && !(Number.isInteger(runs) && runs >= 0)) {
    return res.status(400).json({ error: "Runs must be a whole number from 0" });
  }
  if (remark !== undefined && typeof remark !== "string") {
    return res.status(400).json({ error: "The remark must be text" });
  }
  res.json(toRow(change(batter, { runs, remark })));
});
