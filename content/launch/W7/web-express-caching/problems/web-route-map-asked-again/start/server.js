import express from "express";
import { answerMap } from "./answer.js";
import { draws, moveLastStop } from "./maps.js";

const app = express();

app.get("/maps/:route", answerMap);

// For the office: how often a map was drawn, and a change of a map.
app.get("/draws", (req, res) => {
  res.json({ draws: draws() });
});
app.post("/maps/:route/move", (req, res) => {
  moveLastStop(req.params.route);
  res.status(204).end();
});

app.listen(process.env.PORT, () => console.log("Route maps are ready"));
