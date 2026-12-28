import { readFileSync } from "node:fs";
import express from "express";
import { stopAnswer, tripAnswer } from "./answers.js";
import { breaks, faults } from "./contract.js";
import { findStop, findTrip } from "./office.js";

const app = express();
app.use(express.json());

app.get("/trips/:id", (req, res) => {
  const row = findTrip(req.params.id);
  if (!row) return res.status(404).json({ error: "No such trip" });
  res.json(tripAnswer(req.params.id, row));
});
app.get("/stops/:code", (req, res) => {
  const row = findStop(req.params.code);
  if (!row) return res.status(404).json({ error: "No such stop" });
  res.json(stopAnswer(row));
});

// Asks our own API for every address in api.json: { "/trips/7": [the faults of its answer], … }
app.get("/self-check", async (req, res) => {
  const found = {};
  for (const [address, shape] of Object.entries(JSON.parse(readFileSync("api.json", "utf8")))) {
    const answer = await fetch(`http://127.0.0.1:${process.env.PORT}${address}`);
    found[address] = faults(shape, await answer.json());
  }
  res.json(found);
});

// Your two functions, for any shape: { "shape", "answer" } and { "before", "after" }
app.post("/faults", (req, res) => {
  res.json(faults(req.body.shape, req.body.answer));
});
app.post("/breaks", (req, res) => {
  res.json(breaks(req.body.before, req.body.after));
});

app.listen(process.env.PORT, () => console.log("The contract desk is open"));
