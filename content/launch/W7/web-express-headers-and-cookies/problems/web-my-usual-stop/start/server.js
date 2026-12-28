import cookieParser from "cookie-parser";
import express from "express";
import { stops } from "./stops.js";

const app = express();
app.use(express.json());
app.use(cookieParser());

app.get("/board", (req, res) => {
  // Everybody is a first visitor, so far.
  res.json({ stop: null });
});

app.put("/board/my-stop", (req, res) => {
  const code = req.body?.stop;
  // Is it a stop? Then the browser has to remember it.
  res.json({ stop: code });
});

// DELETE /board/my-stop is yours.

app.listen(process.env.PORT, () => console.log("The board is on"));
