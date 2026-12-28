import { Router } from "express";
import { allMatches, matchByNumber } from "../data/matches.js";

export const matches = Router();

matches.get("/", async (req, res) => {
  res.json(await allMatches());
});

matches.get("/:id", async (req, res) => {
  const match = await matchByNumber(Number(req.params.id));
  if (!match) {
    return res.status(404).json({ error: "No match with this number" });
  }
  res.json(match);
});
