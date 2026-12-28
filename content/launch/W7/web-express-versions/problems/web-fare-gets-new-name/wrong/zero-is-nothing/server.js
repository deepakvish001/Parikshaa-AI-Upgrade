import express from "express";
import { getFare, setFare } from "./fares.js";

const oldIsGone = process.env.STEP === "2";
const OLD_SINCE = new Date("2027-01-01T00:00:00Z");
const OLD_ENDS = new Date("2027-07-01T00:00:00Z");
const oldCallers = new Set();

const app = express();
app.use(express.json());

const show = ({ route, farePaise }) =>
  oldIsGone ? { route, farePaise } : { route, fare: farePaise / 100, farePaise };

// The fare in whole paise, or the reason why there is none.
function readFare({ fare, farePaise }) {
  if (fare !== undefined && oldIsGone) return { error: "fare is gone, send farePaise" };
  const paiseFromOld = Math.round(fare * 100);
  if (fare && farePaise && paiseFromOld !== farePaise) return { error: "fare and farePaise do not agree" };
  const paise = farePaise || paiseFromOld;
  if (!paise || paise < 0 || !Number.isInteger(paise)) return { error: "Send a fare" };
  return { paise };
}

function tellOldCaller(req, res) {
  oldCallers.add(req.get("X-App") ?? "unknown");
  res.set({
    Deprecation: `@${OLD_SINCE.getTime() / 1000}`,
    Sunset: OLD_ENDS.toUTCString(),
    Link: '</help/fare-paise>; rel="deprecation"',
  });
}

app.param("route", (req, res, next, route) => {
  if (getFare(route) === undefined) return res.status(404).json({ error: "No such route" });
  next();
});

app.get("/fares/:route", (req, res) => {
  res.json(show(getFare(req.params.route)));
});

app.put("/fares/:route", (req, res) => {
  const body = req.body ?? {};
  if ("fare" in body && !oldIsGone) tellOldCaller(req, res);
  const { paise, error } = readFare(body);
  if (error !== undefined) return res.status(400).json({ error });
  res.json(show(setFare(req.params.route, paise)));
});

app.get("/old-callers", (req, res) => res.json({ apps: [...oldCallers] }));

app.listen(process.env.PORT, () => console.log("The fare office is open"));
