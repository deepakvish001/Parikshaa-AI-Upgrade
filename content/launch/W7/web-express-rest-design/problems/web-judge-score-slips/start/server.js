import express from "express";
import { judgeByToken } from "./judges.js";
import { addSlip, findRound, slipsOf } from "./rounds.js";

const app = express();
app.use(express.json());

app.get("/rounds/:id/slips", (req, res) => {
  if (findRound(req.params.id) === undefined) return res.status(404).json({ error: "No such round" });
  res.json(slipsOf(req.params.id));
});

app.post("/rounds/:id/slips", (req, res) => {
  const token = req.get("authorization")?.replace("Bearer ", "");
  const judge = judgeByToken(token);
  const round = findRound(req.params.id);
  const score = Number(req.body?.score);
  if (!judge || !round || judge.event !== round.event || !(score <= round.max)) {
    return res.status(400).json({ error: "Slip not accepted" });
  }
  const slip = { round: round.id, judge: judge.name, score };
  addSlip(slip);
  res.json(slip);
});

app.listen(process.env.PORT, () => console.log("The scoring desk is open"));
