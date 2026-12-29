**Rewrite `readings.js`** so that a test bench's temperature readings, sent **every ten seconds**, are stored with each bench having **one document for each hour** in `hours`, and nothing elsewhere. `server.js`, `db.js` and `clock.js` are ready. The old program writes a document for each reading, 8,640 a day for one bench.

```json
{"_id": "B2 2026-03-04T10", "bench": "B2", "hour": "2026-03-04T10",
 "count": 2, "sum": 125.5, "min": 61.5, "max": 64,
 "readings": [{"at": <date>, "temp": 61.5}, {"at": <date>, "temp": 64}]}
```

| Function | Used by | Gives |
|---|---|---|
| `addReading({ bench, at, temp })` | `POST /readings` | nothing (the server answers `201`) |
| `hoursOf(bench, day)` | `GET /benches/B2/hours?day=2026-03-04` | the hours of that day that have readings, earliest first; `[]` for none |
| `oneHour(bench, hour)` | `GET /benches/B2/hours/2026-03-04T10` | that hour with its `readings`, or `null` (`404`) |

An hour in an answer is `{"hour": "2026-03-04T10", "count": 2, "average": 62.8, "min": 61.5, "max": 64}`. The average is rounded to one decimal. `oneHour` adds `readings`, in any order.

- `at` comes as text, such as `2026-03-04T10:15:20+05:30`, and some meters send another zone. `hourOf(at)` in `clock.js` gives the hour **on the shop's clock**. Store `at` as a `Date`.
- A reading may come late: it belongs to the hour in which it was taken.
- One bench is a cold box, so temperatures can be zero or below.
- Several readings may come at the same moment, even the first ones of an hour.
- Each function takes **one trip**. `GET /meter` tells the trips of the request before it.
