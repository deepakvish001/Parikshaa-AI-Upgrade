You get a log of attempts in time order. One attempt has the minute, the drill number and a result: `PASS`, `FAIL` or `JAM`.

- A drill is **cleared** once it has a `PASS`.
- For a cleared drill the penalty is the minute of its **first** `PASS`, plus `f` for every `FAIL` on that drill before that pass.
- A `JAM` never adds anything.
- Attempts after the first pass are ignored. A drill that is never cleared adds nothing.

**For each trainee, print the number of cleared drills and the total penalty.** Nothing carries over from one log to the next.

Write the function `drillScore(f, attempts)` (in Python and C: `drill_score`) for one trainee.
