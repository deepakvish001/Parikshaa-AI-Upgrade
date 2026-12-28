Two teachers make the school's timetable together, and it is full of clashes: last Tuesday 9A and 10B stood before the same room. The page saves everything.

One document of the collection `entries`:

```json
{"day": "Mon", "period": 2, "room": "R4", "teacher": "Prabhat Jha", "cls": "9A"}
```

In one period of one day, a room, a teacher and a class can each be used **once**. In any other period, on the same day or on another, they are free again.

**Finish `timetable.js`.** `server.js` calls these three functions:

- `makeRules(entries)` runs at every start, before the first request, on a collection without clashes.
- `add(entries, entry)` saves a new entry.
- `move(entries, _id, day, period)` puts an entry into another period.

`add` and `move` resolve to `null` when it is done. If something is busy, nothing changes, and they resolve to its name: `"room"`, `"teacher"` or `"cls"`. If more than one is busy, any of them is right.

| Request | Done | Something is busy |
|---|---|---|
| `POST /entries` | `201` | `409` and `{"error": "…", "taken": "teacher"}` |
| `PATCH /entries/:id` | `200` | the same |

The rules also hold for requests at the same moment.

**Example.** Prabhat Jha is with 9A in period 2 on Monday. `{"day": "Mon", "period": 2, "room": "Lab", "teacher": "Prabhat Jha", "cls": "10B"}` gets `409` with `"taken": "teacher"`. With `"period": 3` it gets `201`.
