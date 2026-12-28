At the end of the month the Panchganga milk cooperative honours the best members of each centre. The pours are in the collection `pours`, the names in `members`, where `_id` is the member number:

```json
{ "member": 14, "centre": "Kagal", "day": "2026-12-01", "session": "morning", "litres": 6.5 }
{ "_id": 14, "name": "Savita Patil" }
```

Every member in `pours` is also in `members`. Someone may pour at two centres; each centre then counts only its own milk.

**Finish `podium(db, month)` in `reports.js`.** It gets the database and a month as text, and returns the list, with as many calls as you like. `server.js` sends it and is fixed.

**`GET /podium?month=2026-12`** answers `200`:

```json
[
  { "centre": "Kagal", "place": 1, "member": 14, "name": "Savita Patil", "litres": 11.5, "best": { "day": "2026-12-01", "litres": 6.5 } },
  { "centre": "Kagal", "place": 2, "member": 21, "name": "Anil Kamble", "litres": 8, "best": { "day": "2026-12-03", "litres": 8 } },
  { "centre": "Kagal", "place": 2, "member": 27, "name": "Farida Mulla", "litres": 8, "best": { "day": "2026-12-02", "litres": 5 } },
  { "centre": "Murgud", "place": 1, "member": 14, "name": "Savita Patil", "litres": 2, "best": { "day": "2026-12-04", "litres": 2 } }
]
```

- `litres` is all the member's milk at that centre in that month. Most litres is place 1.
- Places are as in sport: equal litres share a place, and the places they use up are skipped. After 1, 2, 2 comes 4.
- Everyone on place 1, 2 or 3 is in the list, even if that is more than three members. No one else is.
- `best` is the member's largest single pour at that centre in that month. If two are equally large, take the earlier day.
- The order is by centre from A to Z, then place, then member number.
- No other field may be there. A month without pours gives `[]`.
