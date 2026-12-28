Every morning the manager of a Nagpur bus depot opens yesterday's report. It must be there before nine, but each month it takes longer: for every trip the program asks the store again and again. **Rewrite `dayReport(day)` in `report.js`** so that one report makes **at most 4 calls to the store**, for 3 trips or 300.

`GET /report?day=2026-11-13` must answer exactly as it does today:

```json
{"day": "2026-11-13", "tickets": 4, "collected": 8000,
 "trips": [{"trip": "T9", "route": "31", "conductor": "Vaishali Raut", "tickets": 4, "collected": 8000, "topStop": "Medical Square"}],
 "conductors": [{"name": "Vaishali Raut", "trips": 1, "collected": 8000, "bonus": 120}]}
```

- Money is in paise. The bonus is 1.5% of each sale, rounded **sale by sale**.
- `trips` keeps the store's order. A trip that sold nothing has `0`, `0` and `null` as `topStop`.
- `topStop` sold the most tickets; if equal, the one that sold first.
- A trip without a conductor has `null`, and no row in `conductors`. If the store does not know the conductor, the id stands as the name.
- `conductors` has one row for each **id**, most money first; if equal, the one whose trip comes first.
- A day without trips: zeros and empty lists.

Each report reads everything again: a sale made, or a name corrected, a moment ago is in it.

`store.js` has functions that take many ids; see there what they give back. Read only through the functions of this file, never `data.json`. `GET /calls` says how many calls the last report made. `server.js` listens on `process.env.PORT`. You may use `express`.
