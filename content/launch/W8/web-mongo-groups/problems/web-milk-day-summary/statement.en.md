Every evening the secretary of the Panchganga milk cooperative writes one line in the big register: how did the day go? The pours of all centres are in the collection `pours`:

```json
{ "member": 14, "centre": "Kagal", "day": "2026-12-01", "session": "morning", "litres": 6.5, "fat": 4 }
```

Every pour has all these fields. **Finish `daySummary(pours, day)` in `reports.js`.** It gets the collection and a day, and gives back one object, not a list. `server.js` sends that object; you cannot change that file.

**`GET /reports/day?day=2026-12-01`** answers `200` and:

| Field | |
|---|---|
| `day` | the day that was asked for |
| `litres` | all litres of the day, added up |
| `pours` | how many pours there were |
| `averageFat` | the fat of all pours added up, divided by the number of pours; each pour counts the same, big or small; not rounded |
| `least` | the litres of the smallest single pour |
| `most` | the litres of the biggest single pour |

```json
{ "day": "2026-12-01", "litres": 23.5, "pours": 4, "averageFat": 5, "least": 3, "most": 9 }
```

No other field may be there, `_id` neither.

On a day with no pours the answer is still `200` and the same six fields. `litres` and `pours` are `0`. The other three are `null`: there is no smallest pour when nobody came.

```json
{ "day": "2026-12-09", "litres": 0, "pours": 0, "averageFat": null, "least": null, "most": null }
```

Try it now: before you write anything, the address answers with the list of that day's pours.
