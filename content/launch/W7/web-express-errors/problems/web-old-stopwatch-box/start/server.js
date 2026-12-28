import express from "express";
import { lanes, read, toMs } from "./stopwatch.js";

const app = express();

app.get("/lanes/:lane", (req, res) => {
  const lane = Number(req.params.lane);
  read(lane, (error, text) => {
    if (error) throw error;
    res.json({ lane, timeMs: toMs(text) });
  });
});

// GET /lanes, all the lanes in one list, is not written yet.

app.use((error, req, res, next) => {
  console.error(error);
  res.status(502).json({ error: "The stopwatch box gave no time" });
});

app.listen(process.env.PORT, () => console.log("The timing desk is open"));
