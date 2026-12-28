import express from "express";
import { forgetBus, nextBuses } from "./board.js";
import { moveClock } from "./clock.js";
import { calls, setDelay, setOpen, stops } from "./depot.js";

const app = express();
app.use(express.json());

app.get("/stops/:stop/next", async (req, res) => {
  if (!stops.includes(req.params.stop)) return res.status(404).json({ error: "No such stop" });
  try {
    res.json(await nextBuses(req.params.stop));
  } catch {
    res.status(502).json({ error: "The depot does not answer" });
  }
});

app.post("/buses/:no/delay", async (req, res) => {
  setDelay(req.params.no, req.body.minutes);
  await forgetBus(req.params.no);
  res.status(204).end();
});

// For trying things out: the depot's calls, the depot closed or open, the clock moved on.
app.get("/depot", (req, res) => {
  res.json({ calls: calls() });
});
app.put("/depot", (req, res) => {
  setOpen(req.body.open);
  res.status(204).end();
});
app.post("/clock", (req, res) => {
  moveClock(req.body.seconds);
  res.status(204).end();
});

// A delay that comes while the depot is at work on an answer for this stop. Three people ask: one before
// the delay, one right after it, one when both have their answers.
app.post("/delay-on-the-way", async (req, res) => {
  const { stop, bus, minutes } = req.body;
  const first = nextBuses(stop);
  while (calls() === 0) await new Promise(setImmediate);
  setDelay(bus, minutes);
  await forgetBus(bus);
  const second = nextBuses(stop);
  await Promise.all([first, second]);
  res.json({ rightAfter: await second, later: await nextBuses(stop), calls: calls() });
});

app.listen(process.env.PORT, () => console.log("The boards are lit"));
