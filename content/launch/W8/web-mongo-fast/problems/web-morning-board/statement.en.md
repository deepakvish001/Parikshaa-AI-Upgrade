Every morning a screen in the repair shop shows the day's jobs. The board is right, but it takes ages to come up. **Rewrite `board.js`** so that it asks the database for less. The answer must stay the same.

`GET /board?day=2026-03-04`

```json
{"day": "2026-03-04", "waiting": 36, "jobs": [
  {"token": 1, "gadget": "Redmi Note 13", "customer": "Joseph D'Souza", "technician": "Suresh Pillai"}]}
```

- `jobs` are the jobs of that day by `token`, lowest first; `[]` if there are none. A day has at most 12.
- `waiting` counts **all** jobs of the shop whose `status` is `"waiting"`, of any day.
- A job that nobody has taken yet has no `technician`: show `null`.
- A customer may have asked for their data to be deleted. The job stays, with `null` as the name.

The documents:

```json
{"_id": "K-334", "day": "2026-03-04", "token": 7, "gadget": "Prestige mixer", "customer": "C-05",
 "technician": "T-2", "status": "waiting", "photo": "data:image/jpeg;base64,…"}
{"_id": "C-05", "name": "Meenakshi Iyer", "phone": "9840022334", "area": "Matunga"}
```

They are in `jobs` and `customers`; `technicians` have an `_id` and a `name` as well.

`GET /meter` tells what the request before it cost. For one board, **at most**:

| In `/meter` | Means | Limit |
|---|---|---|
| `trips` | commands sent to the database | 4 |
| `documents` | documents it handed over | 40 |
| `bytes` | their size together | 8000 |
