import express from "express";
import { claim, showDrive } from "./drives.js";

const app = express();
app.use(express.json());

app.get("/drives/:id", async (req, res) => {
  const drive = await showDrive(req.params.id);
  if (!drive) return res.status(404).json({ error: "no such drive" });
  res.json(drive);
});

app.post("/drives/:id/claims", async (req, res) => {
  const { member, tins } = req.body ?? {};
  if (!Number.isInteger(member)) return res.status(400).json({ error: "member must be a whole number" });
  if (!Number.isInteger(tins) || tins < 1 || tins > 3) return res.status(400).json({ error: "tins must be 1, 2 or 3" });

  const answer = await claim(req.params.id, member, tins);
  if (answer.result === "new") return res.status(201).json(answer.claim);
  if (answer.result === "again") return res.status(200).json(answer.claim);
  res.status(answer.result === "no such drive" ? 404 : 409).json({ error: answer.result });
});

app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).json({ error: err.message });
});

app.listen(process.env.PORT);
