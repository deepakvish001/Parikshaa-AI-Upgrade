import { Router } from "express";
import { allMatches, matchByNumber } from "../data/matches.js";

export const matches = Router();

matches.get("/", async (req, res) => {
  res.json(await allMatches());
});

matches.get("/:id", async (req, res) => {
  const { id } = req.params;
  if (id === "today") {
    const [first] = await allMatches();
    return res.json(first);
  }
  if (id === "next") {
    const [, second] = await allMatches();
    return res.json(second);
  }
  const match = await matchByNumber(Number(id));
  if (!match) {
    return res.status(404).json({ error: "No match with this number" });
  }
  res.json(match);
});
