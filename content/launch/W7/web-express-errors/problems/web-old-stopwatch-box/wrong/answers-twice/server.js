import express from "express";
import { lanes, read, toMs } from "./stopwatch.js";

const app = express();

// The only place that knows the box's callback. A promise settles once, so a second call is lost.
function readText(lane) {
  return new Promise((resolve, reject) => {
    read(lane, (error, text) => (error ? reject(error) : resolve(text)));
  });
}

async function timeOf(lane) {
  return { lane, timeMs: toMs(await readText(lane)) };
}

app.get("/lanes/:lane", (req, res, next) => {
  const lane = lanes.find((one) => String(one) === req.params.lane);
  if (lane === undefined) return res.status(404).json({ error: "The box has no such lane" });
  read(lane, (error, text) => {
    if (error) return next(error);
    let timeMs;
    try {
      timeMs = toMs(text);
    } catch (bad) {
      return next(bad);
    }
    res.json({ lane, timeMs });
  });
});

app.get("/lanes", async (req, res) => {
  const times = lanes.map(async (lane) => {
    try {
      return await timeOf(lane);
    } catch (error) {
      console.error(error);
      return { lane, timeMs: null };
    }
  });
  res.json(await Promise.all(times));
});

app.use((error, req, res, next) => {
  console.error(error);
  res.status(502).json({ error: "The stopwatch box gave no time" });
});

app.listen(process.env.PORT, () => console.log("The timing desk is open"));
