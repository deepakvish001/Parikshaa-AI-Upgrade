import { looked } from "./users.js";

// Only for this exercise: a clock that stands still until a check moves it, and the number of passwords looked at.
let ms = Date.parse("2027-01-11T10:00:00+05:30");

/** The time in milliseconds, as Date.now() would give it. */
export const now = () => ms;

export function mountBench(app) {
  app.post("/bench/clock", (req, res) => {
    ms += Math.round(req.body.add * 1000);
    res.json({ now: new Date(ms + 19_800_000).toISOString().slice(0, 23) + "+05:30" });
  });
  app.get("/bench/looked", (req, res) => res.json({ looked: looked() }));
}
