The results board of the meet has a search, and people type anything into its address. `?minAge=12abc` gives an empty board, `?minAge=` gives everyone, and nobody is told of the mistake. **Mend `GET /results` in `server.js`.** The results are in `results.js` (read-only).

| Parameter | Keeps the results with | Value |
|---|---|---|
| `minAge` | `age` this or more | A whole number, digits only |
| `maxPoints` | `points` this or less | A whole number, digits only |
| `from` | `date` on this day or later | A real day, as `YYYY-MM-DD` |
| `to` | `date` on this day or earlier | A real day, as `YYYY-MM-DD` |

- Each may be left out. Those that are sent work together.
- **The answer:** `200` and a list of the results that fit, in the order of `results.js`. Nothing fits: `[]`.
- `0` is a value like any other: `?maxPoints=0` gives those with 0 points.

**`400` with `{"error": "..."}`**, in your own words, when a parameter

- is there but empty, as in `?minAge=` or `?from=`;
- is not such a number: `12abc`, `1e1`, `-3`, `4.5`;
- is not a real day in this form: `2026-02-30`, `15-11-2026`;
- comes twice, as in `?minAge=12&minAge=15`.

Example: `GET /results?minAge=15&to=2026-11-13` gives `200` and

```json
[{"athlete": "Arjun Rawat", "event": "800 m", "age": 16, "points": 0, "date": "2026-11-13"}]
```

The server listens on `process.env.PORT`. You may use `zod`.
