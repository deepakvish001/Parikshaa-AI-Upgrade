Farmers of the Panchganga milk cooperative pour their milk at a collection centre, morning and evening. Each pour is one document in the collection `pours`:

```json
{ "member": 14, "centre": "Kagal", "day": "2026-12-01", "session": "morning", "litres": 6.5 }
```

The office wants one line for each centre, for one day. **Finish `centreTotals(day)` in `reports.js`.** It gives back a pipeline: a list of stages. `server.js` runs it on `pours` and sends what comes out; you cannot change that file. The first stage is there already: it keeps the pours of that day.

**`GET /reports/centres?day=2026-12-01`** answers `200` and a list with one document for each centre that had a pour on that day:

| Field | |
|---|---|
| `_id` | the centre's name |
| `litres` | all its litres of that day, added up |
| `pours` | how many pours there were; a member who came twice counts twice |

```json
[
  { "_id": "Kagal", "litres": 14.5, "pours": 3 },
  { "_id": "Murgud", "litres": 9, "pours": 1 }
]
```

The order of the list does not matter. No other field may be there. On a day with no pours the answer is `[]`.

Try it now: before you write anything, the address answers with the pours themselves.
