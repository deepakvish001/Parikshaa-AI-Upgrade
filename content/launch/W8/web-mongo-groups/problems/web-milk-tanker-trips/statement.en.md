Tankers of the Panchganga milk cooperative go round the collection centres and pick up the milk in cans. Each trip is one document in the collection `trips`, with all its cans in a list:

```json
{ "_id": "T-101", "tanker": "MH-09-1204", "cans": [{ "centre": "Kagal", "litres": 40 }, { "centre": "Murgud", "litres": 35.5 }] }
```

Some tankers came back empty: the road was closed, or there was no milk. Then the list is `[]`, and in some older documents the field `cans` is not there at all.

**Finish `trips()` and `centres()` in `reports.js`.** Each gives back a pipeline. `server.js` runs it on `trips` and sends what comes out; you cannot change that file.

**`GET /reports/trips`** answers `200` and one object for **every** trip, the empty ones too, in order of the trip number (`_id`, as text). `cans` is how many cans it had, `litres` their total. An empty trip has `0` and `0`.

```json
[
  { "trip": "T-101", "cans": 2, "litres": 75.5 },
  { "trip": "T-102", "cans": 3, "litres": 100 },
  { "trip": "T-103", "cans": 0, "litres": 0 }
]
```

**`GET /reports/centres`** answers `200` and one object for each centre that gave at least one can, over all trips, in order of its name from A to Z. Two cans of one centre on the same trip are two cans. Empty trips add nothing here, and no line either.

```json
[
  { "centre": "Bidri", "cans": 1, "litres": 40 },
  { "centre": "Kagal", "cans": 3, "litres": 100 },
  { "centre": "Murgud", "cans": 1, "litres": 35.5 }
]
```

Each object has exactly these three fields. With nothing to show, the answer is `[]`.
