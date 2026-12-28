At the centres of the Panchganga milk cooperative the scale now writes the time of each pour by itself. In the collection `pours` the field `at` is a `Date`, an exact moment:

```js
{ member: 14, centre: "Kagal", at: new Date("2026-12-01T05:15:00+05:30"), litres: 6.5 }
```

The office wants to see a month day by day, and a year month by month. Days and months are always the ones that **a clock in India** shows (5 hours 30 minutes ahead of UTC, all year). The pour above belongs to 1 December. The server's own clock runs on UTC.

**Finish `byDay(month)` and `byMonth(year)` in `reports.js`.** Each gives back a pipeline. `server.js` runs it on `pours` and sends what comes out; you cannot change that file. `month` and `year` come as text and are always good.

**`GET /reports/days?month=2026-12`** answers `200` and one object for each day of that month with at least one pour:

```json
[
  { "day": "2026-12-01", "litres": 14.5, "pours": 3 },
  { "day": "2026-12-02", "litres": 7, "pours": 1 },
  { "day": "2026-12-31", "litres": 4.5, "pours": 1 }
]
```

**`GET /reports/months?year=2026`** answers `200` and one object for each month of that year with at least one pour:

```json
[
  { "month": "2026-10", "litres": 4, "pours": 2 },
  { "month": "2026-11", "litres": 11, "pours": 2 },
  { "month": "2026-12", "litres": 26, "pours": 5 }
]
```

`litres` is the total, `pours` how many there were. Both lists go from the earliest to the latest. Nothing from another month or another year may be in them. Days and months without a pour are left out; if there is none at all, the answer is `[]`. No other field may be there.
