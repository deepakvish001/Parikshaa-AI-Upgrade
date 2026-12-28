The pour book of the Panchganga milk cooperative knows only member numbers. Each pour is one document in the collection `pours`:

```json
{ "_id": 2, "member": 21, "day": "2026-12-01", "litres": 3 }
```

The names are in the collection `members`, where `_id` is the member number:

```json
{ "_id": 21, "name": "Anil Kamble", "village": "Murgud" }
```

The clerk wants to read out the pours of a day with their names. **Finish `poursOf(day)` in `reports.js`.** It gives back a pipeline: a list of stages. `server.js` runs it on `pours` and sends what comes out; you cannot change that file.

**`GET /pours?day=2026-12-01`** answers `200` and a list with one document for each pour of that day, the smallest pour number first:

| Field | |
|---|---|
| `pour` | the pour's number, its `_id` in `pours` |
| `litres` | its litres |
| `member` | the member as one object, `{ "name", "village" }` |

Some members have left, and their number is no longer in `members`. Their milk still counts: the pour stays in the list, with `"member": null`.

```json
[
  { "pour": 1, "litres": 6.5, "member": { "name": "Savita Patil", "village": "Kagal" } },
  { "pour": 2, "litres": 3, "member": { "name": "Anil Kamble", "village": "Murgud" } },
  { "pour": 3, "litres": 8, "member": null }
]
```

A member who poured twice that day is there twice. No other field may be there, not in `member` either. On a day with no pours the answer is `[]`.
