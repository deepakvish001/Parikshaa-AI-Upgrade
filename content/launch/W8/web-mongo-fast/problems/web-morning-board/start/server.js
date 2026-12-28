import express from "express";
import { board } from "./board.js";
import { meter, startMeter } from "./db.js";

const app = express();

app.get("/meter", (req, res) => res.json(meter));
app.get("/board", async (req, res) => {
  startMeter();
  res.json(await board(req.query.day));
});

app.listen(process.env.PORT, () => console.log("The screen is on"));
