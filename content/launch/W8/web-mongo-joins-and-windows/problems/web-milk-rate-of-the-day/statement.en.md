The Panchganga milk cooperative changes its rates a few times a year. Each change is a new document in the collection `rates`; the old ones stay:

```json
{ "animal": "cow", "from": "2026-11-30", "paise": 4400 }
```

This means 4400 paise for a litre of cow milk, from that day on (the day itself included) until the next rate for cow milk. An animal never has two rates with the same `from`. A rate may be written down before its day comes.

The pours are in `pours`:

```json
{ "member": 14, "day": "2026-12-01", "session": "morning", "animal": "cow", "litres": 6.5 }
```

A bill must use the rate that was valid **on the day of the pour**. **Finish `billLines(member, from, to)` in `reports.js`.** It gives back a pipeline that `server.js` runs on `pours`; you cannot change that file.

**`GET /members/14/bill?from=2026-12-01&to=2026-12-02`** answers `200` and a list with one line for each pour of the member, both days included:

```json
[
  { "day": "2026-12-01", "session": "morning", "animal": "cow", "litres": 6.5, "rate": 4400, "paise": 28600 },
  { "day": "2026-12-01", "session": "evening", "animal": "cow", "litres": 5, "rate": 4400, "paise": 22000 },
  { "day": "2026-12-02", "session": "morning", "animal": "buffalo", "litres": 3, "rate": 6200, "paise": 18600 }
]
```

- The lines are in the order of the days, and within a day morning comes before evening. A member has at most one pour in a session.
- `rate` is the valid rate for a litre, `paise` is `litres` times `rate`.
- If the animal had no rate yet on that day, the line stays, with `"rate": null` and `"paise": null`.
- No other field may be there. Without pours the answer is `[]`.
