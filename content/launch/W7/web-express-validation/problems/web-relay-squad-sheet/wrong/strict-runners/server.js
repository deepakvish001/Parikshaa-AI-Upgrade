import express from "express";
import { z } from "zod";

const app = express();
app.use(express.json());

const squads = [];

const isBib = (n) => Number.isInteger(n) && n >= 1 && n <= 999;

const Runner = z.strictObject({
  name: z.string().min(1, "A runner needs a name"),
  bib: z.number("A bib is a number").refine(isBib, "A bib is a whole number from 1 to 999"),
});

const Squad = z.strictObject({
  school: z.string().min(1, "Which school is it?"),
  runners: z.array(Runner).min(4, "A squad has at least 4 runners").max(6, "A squad has at most 6 runners").superRefine(noBibTwice),
});

function noBibTwice(runners, ctx) {
  const seen = new Set();
  runners.forEach(({ bib }, i) => {
    if (seen.has(bib)) ctx.addIssue({ code: "custom", path: [i, "bib"], message: `Bib ${bib} is already in this squad` });
    seen.add(bib);
  });
}

// ["runners", 2, "bib"] becomes "runners[2].bib"
function place(path) {
  const text = path.map((step) => (typeof step === "number" ? `[${step}]` : `.${step}`)).join("");
  return text.replace(/^\./, "") || "body";
}

function faults(error) {
  return error.issues.flatMap((issue) =>
    issue.code === "unrecognized_keys"
      ? issue.keys.map((key) => ({ at: key, message: "The sheet has no such field" }))
      : [{ at: place(issue.path), message: issue.message }],
  );
}

app.get("/squads", (req, res) => {
  res.json(squads);
});

app.post("/squads", (req, res) => {
  const sent = Squad.safeParse(req.body);
  if (!sent.success) return res.status(400).json({ errors: faults(sent.error) });
  const squad = { id: squads.length + 1, ...sent.data };
  squads.push(squad);
  res.status(201).json(squad);
});

app.listen(process.env.PORT, () => console.log("The relay desk is open"));
