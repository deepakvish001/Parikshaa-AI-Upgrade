A hill post keeps forty years of daily rain. One search freezes everything, and sealing old pages takes every hand. **Mend both functions in `rain.js`.** The starter's answers are right, but nothing else can run meanwhile.

**`wettestRun(archive, days, signal)`** finds the `days` days in a row with the most rain and gives `{ from, total }`: the run's first day (counted from 0) and its millimetres.

- Of equal runs, the first. If the archive is shorter than `days`: `null`.
- `archive.at(day)` is one **reading**, `archive.length` the number of days. After at most **1000 readings** the loop must get a turn, so that waiting timers and files can run.
- `signal` is an `AbortSignal` and may be missing. Once it is aborted, no further reading is made and the promise rejects with `signal.reason` itself. It may be aborted before the call.

**`sealMonths(pages, seal)`** gives the answers of `seal(page)` in the order of `pages`.

- `seal` works in Node's thread pool, which has 4 threads. **Three** seals run at once, never more, so one thread stays free for files.
- When one is done and pages wait, the next begins right away.
- No page: `[]`. `seal` never fails.

`node main.js run 3 10` makes two searches at once:

```
3 days: 420 mm from day 5120
the loop was free
10 days: 600 mm from day 9000
the loop was free
```

`node main.js seal 12` prints the twelve answers, then `most at once: 3` and `a hand stood idle: no`. For `stop`, see `main.js`.
