**Finish `centreAnimals()` in `reports.js`**: milk per centre and animal, with the thin pours counted. Each pour is a document in `pours`; `fat` is in percent:

```json
{ "member": 14, "centre": "Kagal", "animal": "cow", "litres": 6.5, "fat": 4 }
```

It gives back a pipeline. `server.js` runs it on `pours` and sends what comes out; you cannot change that file.

**`GET /reports/animals`** answers `200` and one object for each centre **and** animal that has at least one pour:

| Field | |
|---|---|
| `centre`, `animal` | the centre's name, and `"cow"` or `"buffalo"` |
| `litres` | all these litres, added up |
| `pours` | how many pours there were |
| `thin` | how many of these pours were thin |

```json
[
  { "centre": "Kagal", "animal": "buffalo", "litres": 9, "pours": 2, "thin": 1 },
  { "centre": "Kagal", "animal": "cow", "litres": 9.5, "pours": 2, "thin": 1 },
  { "centre": "Murgud", "animal": "cow", "litres": 7, "pours": 1, "thin": 0 }
]
```

- Cow milk is thin when its fat is under 3.5, buffalo milk when it is under 5.5. Exactly 3.5 or 5.5 is not thin.
- Pours from the old books have no field `animal`. All of that was cow milk: count it as `"cow"`, with the limit for cows.
- Some pours were never tested. Then `fat` is `null`, or the field is not there at all. Such a pour counts in `litres` and `pours`, but it is not thin.
- The list goes by centre from A to Z, and within a centre by animal from A to Z.
- No other field may be there. With no pours at all, the answer is `[]`.
