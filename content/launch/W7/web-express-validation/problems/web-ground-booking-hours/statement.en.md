Teams book practice grounds for the sports meet. Today each field is looked at alone, so a booking may end before it starts. **Finish `POST /bookings` in `server.js`.** `GET /bookings`, the list, is ready. The server listens on `process.env.PORT`.

```json
{"ground": "Lake Ground", "start": "2026-11-14T09:00:00+05:30", "end": "2026-11-14T11:00:00+05:30", "minPlayers": 8, "maxPlayers": 22}
```

| Field | Rule | A fault is told at |
|---|---|---|
| `ground` | a text, not empty | `ground` |
| `start`, `end` | date, time and zone as above; the zone is `Z` or like `+05:30`, never left out | the field itself |
| `end` | after `start`, at most 3 hours later | `end` |
| `minPlayers`, `maxPlayers` | whole numbers from 1 | the field itself |
| `maxPlayers` | not less than `minPlayers` | `maxPlayers` |

- The two times may have **different zones**. A booking may go past midnight.
- A rule between two fields is looked at when **both** are right by themselves, even if a third field is wrong.

**All right:** `201` and the booking with its `id` (1, 2, 3…). Both times are saved and answered in the form of `toISOString()`: `"start": "2026-11-14T03:30:00.000Z"`.

**Else:** `400`, nothing is saved, and all the faults in any order, each field once, in your own words:

```json
{"errors": [{"field": "end", "message": "The end must be after the start"}]}
```

No body at all counts as `{}`. Whether the ground is free is not your work. You may use `zod`.
