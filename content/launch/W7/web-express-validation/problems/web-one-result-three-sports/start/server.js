import express from "express";
import { z } from "zod";

const app = express();
app.use(express.json());

const results = [];

// Made for races only. Then the jumps and the matches came, and now everything is optional.
const Result = z.object({
  kind: z.string(),
  athlete: z.string().optional(),
  timeMs: z.number().optional(),
  attempts: z.array(z.any()).optional(),
  home: z.string().optional(),
  away: z.string().optional(),
  homeGoals: z.number().optional(),
  awayGoals: z.number().optional(),
});

function summaryOf(result) {
  return { seconds: result.timeMs / 1000 };
}

app.get("/results", (req, res) => {
  res.json(results);
});

app.post("/results", (req, res) => {
  const sent = Result.safeParse(req.body ?? {});
  if (!sent.success) {
    const errors = sent.error.issues.map((issue) => ({ field: issue.path[0], message: issue.message }));
    return res.status(400).json({ errors });
  }
  const result = { id: results.length + 1, ...sent.data, summary: summaryOf(sent.data) };
  results.push(result);
  res.status(201).json(result);
});

app.listen(process.env.PORT, () => console.log("The results desk is open"));
