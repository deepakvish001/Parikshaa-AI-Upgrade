import express from "express";
import { judgeByToken } from "./judges.js";
import { addSlip, findRound, slipsOf } from "./rounds.js";

const app = express();
const refuse = (res, status, error) => res.status(status).json({ error });

function knownJudge(req, res, next) {
  const [scheme, token] = (req.get("authorization") ?? "").split(" ");
  const judge = scheme === "Bearer" ? judgeByToken(token) : undefined;
  if (judge === undefined) {
    res.set("WWW-Authenticate", "Bearer");
    return refuse(res, 401, "Show the token on your judge's card");
  }
  res.locals.judge = judge;
  next();
}

function knownRound(req, res, next) {
  const round = findRound(req.params.id);
  if (round === undefined) return refuse(res, 404, "No such round");
  res.locals.round = round;
  next();
}

function ownEvent(req, res, next) {
  const { judge, round } = res.locals;
  if (judge.event !== round.event) return refuse(res, 403, `You judge ${judge.event}, not ${round.event}`);
  next();
}

app.get("/rounds/:id/slips", knownRound, (req, res) => {
  res.json(slipsOf(res.locals.round.id));
});

// The order of the names is the order in which a slip is looked at. The body is read fourth.
app.post("/rounds/:id/slips", knownJudge, knownRound, ownEvent, express.json(), (req, res) => {
  const { judge, round } = res.locals;
  const score = req.body?.score;
  if (!score || typeof score !== "number") return refuse(res, 400, "Send the score as a number");
  if (score < 0 || score > round.max || !Number.isInteger(score * 2)) {
    return refuse(res, 422, `A score goes from 0 to ${round.max} in half points`);
  }
  if (slipsOf(round.id).some((slip) => slip.judge === judge.name)) {
    return refuse(res, 409, "Your slip for this round is already here");
  }
  const slip = { round: round.id, judge: judge.name, score };
  addSlip(slip);
  res.status(201).json(slip);
});

app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") return refuse(res, 400, "The body is not JSON");
  next(err);
});

app.listen(process.env.PORT, () => console.log("The scoring desk is open"));
