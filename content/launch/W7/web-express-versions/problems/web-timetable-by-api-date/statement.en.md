Kolhapur's timetable API gives each version a date. An app says in the header `Api-Version` which one it was written for. Today everyone gets the newest answer, and old apps break. **Finish `server.js`.** `timetables.js` holds the timetables in the newest form; you cannot change it.

`GET /timetables/12A` in the three versions, newest first:

| Version | What it looks like |
|---|---|
| `2026-03-01` | As in `timetables.js` |
| `2025-10-01` | The same, but `stops` is a list of names |
| `2025-04-01` | As `2025-10-01`, but no `trips`; in its place `times`, a list of the `leaves` |

So the oldest answer is:

```json
{"route": "12A", "stops": ["Rankala Bus Stand", "Mahalaxmi Temple", "Shahupuri"], "times": ["06:15", "07:40"]}
```

**Which version**

- No header: `2025-04-01`. The first apps never sent one.
- One of the three dates: that version.
- Anything else, another date too: `400` and this answer, oldest version first:

```json
{"error": "Unknown version", "versions": ["2025-04-01", "2025-10-01", "2026-03-01"]}
```

**In the answer**

- The header `Api-Version` says which version was used, also with a `404`. A `400` does not have it.
- `Vary` names `Api-Version` in **every** answer, errors too.

A route we do not have still gets `404` and `{"error": "No such route"}`, in all versions. The server listens on `process.env.PORT`. You may use `express`.
