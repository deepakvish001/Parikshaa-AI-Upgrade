// Only for this exercise: a clock that stands still until a check moves it, and a look at the limiter's size.
let ms = Date.parse("2027-01-11T10:00:00+05:30");

/** The time in milliseconds, as Date.now() would give it. */
export const now = () => ms;

export function mountBench(app, size) {
  app.post("/bench/clock", (req, res) => {
    ms += Math.round(req.body.add * 1000);
    res.json({ now: new Date(ms + 19_800_000).toISOString().slice(0, 23) + "+05:30" });
  });
  app.get("/bench/size", (req, res) => res.json({ callers: size() }));
}
