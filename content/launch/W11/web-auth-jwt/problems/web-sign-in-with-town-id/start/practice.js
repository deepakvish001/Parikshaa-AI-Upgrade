import { Router } from "express";
import { countSwaps, forgetCodes, newCode, sitDown } from "./town.js";

// For trying things out: Town ID's side of the story, and a neighbour. A real server never has it.
export const practice = Router();

// {"person": "t-207"}: who sits before Town ID's page. {"agrees": false}: they say no. {"forgets": true}: all codes given so far are void.
practice.post("/town", (req, res) => {
  if (req.body.forgets) forgetCodes();
  else sitDown(req.body);
  res.sendStatus(204);
});

practice.get("/swaps", (req, res) => {
  res.json({ swaps: countSwaps() });
});

// Two addresses from GET /signin: how long is the shorter state, and in how many of 100 places are the two the same?
practice.post("/compare", (req, res) => {
  const [one, other] = [req.body.one, req.body.other].map((address) => new URL(address, "http://town.example").searchParams.get("state") ?? "");
  const same = [...one].filter((letter, place) => letter === other[place]).length;
  res.json({ length: Math.min(one.length, other.length), alike: Math.round((100 * same) / (one.length || 1)) });
});

// Bijoy, in a browser of their own, begins to sign in and stops one step before the end.
// The address that they did not open is the link they send around.
practice.post("/neighbour", async (req, res) => {
  const begin = await fetch(`http://localhost:${process.env.PORT}/signin`, { redirect: "manual" });
  const asked = new URL(begin.headers.get("location") ?? "/", "http://town.example");
  const code = newCode("t-207");
  const link = new URLSearchParams({ code });
  if (asked.searchParams.has("state")) link.set("state", asked.searchParams.get("state"));
  res.json({ link: `/signin/back?${link}`, code });
});
