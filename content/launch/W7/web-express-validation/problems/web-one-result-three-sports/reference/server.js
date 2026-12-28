import express from "express";
import { z } from "zod";

const app = express();
app.use(express.json());

const results = [];

const Name = z.string().min(1, "A name is needed");
const Goals = z.int("A whole number of goals").min(0, "Goals begin at 0");
const Centimetres = z.int("Whole centimetres, or null for a foul").min(1, "At least 1 cm");

const Result = z.discriminatedUnion("kind", [
  z.strictObject({
    kind: z.literal("race"),
    athlete: Name,
    timeMs: z.int("Whole milliseconds").min(1, "At least 1 ms"),
  }),
  z.strictObject({
    kind: z.literal("jump"),
    athlete: Name,
    attempts: z.array(Centimetres.nullable()).min(1, "At least 1 attempt").max(3, "At most 3 attempts"),
  }),
  z.strictObject({
    kind: z.literal("match"),
    home: Name,
    away: Name,
    homeGoals: Goals,
    awayGoals: Goals,
  }),
]);

function summaryOf(result) {
  switch (result.kind) {
    case "race":
      return { seconds: result.timeMs / 1000 };
    case "jump": {
      const valid = result.attempts.filter((cm) => cm !== null);
      return { bestCm: valid.length > 0 ? Math.max(...valid) : null };
    }
    case "match": {
      const { home, away, homeGoals, awayGoals } = result;
      if (homeGoals === awayGoals) return { winner: null };
      return { winner: homeGoals > awayGoals ? home : away };
    }
  }
}

function faults(error) {
  const messages = new Map(); // a field and its first message: two wrong attempts are one fault
  const add = (field, message) => {
    if (!messages.has(field)) messages.set(field, message);
  };
  for (const issue of error.issues) {
    if (issue.code === "unrecognized_keys") {
      for (const key of issue.keys) add(key, "This kind of result has no such field");
    } else {
      add(issue.path[0], issue.message);
    }
  }
  return [...messages].map(([field, message]) => ({ field, message }));
}

app.get("/results", (req, res) => {
  res.json(results);
});

app.post("/results", (req, res) => {
  const sent = Result.safeParse(req.body ?? {});
  if (!sent.success) return res.status(400).json({ errors: faults(sent.error) });
  const result = { id: results.length + 1, ...sent.data, summary: summaryOf(sent.data) };
  results.push(result);
  res.status(201).json(result);
});

app.listen(process.env.PORT, () => console.log("The results desk is open"));
