import express from "express";
import { z } from "zod";

const app = express();
app.use(express.json());

const squads = [];

const Squad = z.object({
  school: z.string().min(1),
  runners: z.array(z.any()),
});

app.get("/squads", (req, res) => {
  res.json(squads);
});

// So far this finds only a missing school or a missing list. The rest of the rules are yours.
app.post("/squads", (req, res) => {
  const sent = Squad.safeParse(req.body);
  if (!sent.success) return res.status(400).json({ errors: [{ at: "body", message: "The sheet is wrong" }] });
  const squad = { id: squads.length + 1, ...sent.data };
  squads.push(squad);
  res.status(201).json(squad);
});

app.listen(process.env.PORT, () => console.log("The relay desk is open"));
