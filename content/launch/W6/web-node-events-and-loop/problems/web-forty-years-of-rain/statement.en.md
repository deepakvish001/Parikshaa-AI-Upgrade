A search through forty years of rain freezes everything, and sealing takes every hand. **Mend both functions in `rain.js`.** The starter's answers are right, but nothing else can run.

**`wettestRun(archive, days, signal)`** finds the `days` days in a row with the most rain and gives `{ from, total }`: the run's first day (counted from 0) and its millimetres.

- Of equal runs, the first. If the archive is shorter than `days`: `null`.
- `archive.at(day)` is one **reading**, `archive.length` the number of days. After at most **1000 readings** the loop must get a turn for waiting timers and files.
- `signal`, an `AbortSignal`, may be missing. Once it is aborted, even before the call, no further reading is made and the promise rejects with `signal.reason` itself.

**`sealMonths(pages, seal)`** gives the answers of `seal(page)` in the order of `pages`.

- `seal` works in Node's pool of 4 threads. **Three** run at once, never more: one thread stays free for files.
- When one is done, the next begins right away.
- No page: `[]`. `seal` never fails.

`node main.js run 3` prints this; `run 3 10` makes two searches at once:

```
3 days: 420 mm from day 5120
the loop was free
```

`node main.js seal 12` ends with `most at once: 3` and `a hand stood idle: no`.
