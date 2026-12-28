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
function readFare(body) {
  const sentOld = "fare" in body;
  const sentNew = "farePaise" in body;
  if (sentOld && oldIsGone) return { error: "fare is gone, send farePaise" };
  if (!sentOld && !sentNew) return { error: "Send farePaise" };
  if (sentOld && typeof body.fare !== "number") return { error: "fare must be a number" };
  const paiseFromOld = Math.round(body.fare * 100); // 19.99 * 100 is a little less than 1999
  if (sentOld && sentNew && paiseFromOld !== body.farePaise) return { error: "fare and farePaise do not agree" };
  const paise = sentNew ? body.farePaise : paiseFromOld;
  if (!Number.isInteger(paise) || paise < 0) return { error: "A fare is whole paise, 0 or more" };
  return { paise };
}

app.use((req, res, next) => {
  if (oldIsGone) return next();
  res.set({
    Deprecation: `@${OLD_SINCE.getTime() / 1000}`,
    Sunset: OLD_ENDS.toUTCString(),
    Link: '</help/fare-paise>; rel="deprecation"',
  });
  next();
});

app.param("route", (req, res, next, route) => {
  if (getFare(route) === undefined) return res.status(404).json({ error: "No such route" });
  next();
});

app.get("/fares/:route", (req, res) => {
  res.json(show(getFare(req.params.route)));
});

app.put("/fares/:route", (req, res) => {
  const body = req.body ?? {};
  if ("fare" in body && !oldIsGone) oldCallers.add(req.get("X-App") ?? "unknown");
  const { paise, error } = readFare(body);
  if (error !== undefined) return res.status(400).json({ error });
  res.json(show(setFare(req.params.route, paise)));
});

app.get("/old-callers", (req, res) => res.json({ apps: [...oldCallers] }));

app.listen(process.env.PORT, () => console.log("The fare office is open"));
