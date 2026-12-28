The dairy of the Panchganga milk cooperative makes ghee from rich milk and fills packets with thin milk. So each evening it wants the milk of the day sorted by fat. Each pour is one document in the collection `pours`:

```json
{ "member": 14, "day": "2026-12-01", "litres": 6.5, "fat": 4 }
```

**Finish `fatBands(pours, day)` in `reports.js`.** It gets the collection and a day and returns a list, with as many calls to the database as you like. `server.js` sends that list; you cannot change that file.

**`GET /reports/fat?day=2026-12-01`** answers `200` and **always these five lines, in this order**:

```json
[
  { "from": 3, "to": 3.5, "pours": 1, "litres": 3 },
  { "from": 3.5, "to": 4.5, "pours": 2, "litres": 11.5 },
  { "from": 4.5, "to": 6, "pours": 0, "litres": 0 },
  { "from": 6, "to": 10, "pours": 1, "litres": 4 },
  { "from": null, "to": null, "pours": 1, "litres": 2.5 }
]
```

- The first four lines are the bands. `from` and `to` are fixed, as above. `pours` is how many pours of that day fall into the band, `litres` their litres added up.
- A pour exactly on an edge belongs to the band that begins there: fat 3.5 is in the second line, not in the first.
- The last line is for the rest: fat under 3, fat of 10 or more, and pours that were never tested. For those, `fat` is `null` or the field is not there.
- A line with nothing in it stays, with `0` and `0`. On a day with no pours all five are like that.
- No other field may be there.
