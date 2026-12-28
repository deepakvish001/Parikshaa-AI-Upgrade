Everyone in the repair shop writes remarks on a job: "chip ordered", "customer called". Most jobs get three, some get sixty, and nothing limits them. The old program keeps all of them inside the job, so the board on the wall, which shows only the last three, loads every word ever written.

**Rewrite `remarks.js`**; `server.js` and `db.js` are ready. A document in `jobs` holds the **last three** remarks, newest first, and how many there are in all:

```json
{"_id": "J-214", "gadget": "Bajaj mixer", "remarkCount": 2,
 "lastRemarks": [{"by": "Dinesh", "text": "Short near the power chip"},
                 {"by": "Salma", "text": "Customer told: 3 more days"}]}
```

**Every** remark, those three too, is a document of its own in `remarks`, with a number that goes 1, 2, 3 within its job:

```json
{"job": "J-214", "n": 2, "by": "Dinesh", "text": "Short near the power chip"}
```

| Function | Used by | Gives |
|---|---|---|
| `addRemark(no, { by, text })` | `POST /jobs/J-214/remarks` | `{"n", "by", "text"}`, or `null` if there is no such job (`404`) |
| `board()` | `GET /jobs` | all documents of `jobs`, by `_id`, A to Z |
| `remarksBefore(no, before)` | `GET /jobs/J-214/remarks?before=8` | the five nearest remarks with `n` below `before`, highest `n` first, as `{"n", "by", "text"}` |

- Without `?before` the server passes `Infinity`, so the newest five come. With none left, or no such job: `[]`.
- For a job that does not exist nothing is written.
- Ten people may write on one job at the same moment: no remark is lost and no number comes twice.
- `board` and `remarksBefore` take one trip each, `addRemark` at most two. `GET /meter` tells the trips of the request before it.
