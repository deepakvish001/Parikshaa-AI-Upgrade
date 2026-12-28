The school's notice board is on every phone now. At eight in the morning all the parents look at once, and the office's old computer, where the database runs, groans: every look opens a new connection to it, and that takes a while.

`school-db.js` is given and cannot be changed. Its `openDb()` opens a connection, writes the line `db: open` to the log, and gives a promise of the database.

**In `server.js`, change when the database is opened:**

- It is opened **once** each time the program starts, however many requests come, also when many come at the same moment.
- That happens **before** the server begins to listen on `process.env.PORT`: in the log, `db: open` stands just above the starter's line `The notice board is ready`. So the very first request gets its answer.
- The notices live in the collection `notices` of the database. After a restart of the program they are all still there.

The answers stay as they are now:

| Request | Answer |
|---|---|
| `GET /notices` | `200` and all the notices, in any order |
| `POST /notices` with `{"title": "Bring a water bottle", "on": "2026-07-14"}` | `201` and the same notice |

**Example.** The program starts, and eight parents ask at the same moment. All eight get `200` and this list, and `db: open` stands in the log one time, not eight:

```json
[{"title": "Fees by Friday", "on": "2026-07-10"}, {"title": "Sports day at 7", "on": "2026-07-18"}]
```
