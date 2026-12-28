The accounting year of the Panchganga milk cooperative runs from April to March. When it is closed, the ledger gets one page for each month. The pours are in the collection `pours`; `at` is a `Date`:

```js
{ litres: 6.5, at: new Date("2026-05-04T06:10:00+05:30") }
```

**Finish `closeYear(db, year)` in `reports.js`.** It writes into the collection `ledger`. `year` is a number: `2026` means April 2026 to March 2027. For **every** one of these twelve months one document stands there afterwards:

| Field | |
|---|---|
| `_id` | the month, `"2026-04"` to `"2027-03"` |
| `litres` | all litres of that month, `0` if no milk came |
| `total` | all litres from the beginning of April to the end of that month |

A pour belongs to the month that a clock in India shows (5 hours 30 minutes ahead of UTC).

`server.js` has the routes and is fixed. **`POST /ledger/2026`** calls your function, then answers `200` with the pages of that year as they now stand in `ledger`, April first. The list begins like this:

```json
[
  { "_id": "2026-04", "litres": 0, "total": 0 },
  { "_id": "2026-05", "litres": 16.5, "total": 16.5 },
  { "_id": "2026-06", "litres": 0, "total": 16.5 }
]
```

A year is often closed again, because a forgotten pour turned up or a wrong one was struck out:

- There are still twelve pages, now with the new numbers.
- `PUT /ledger/2026-05/signature` lets the accountant sign a page: it gets a field `signedBy`. A signature stays when the year is closed again.
- Pages of other years stay as they are.
