**Change `prepare(db)` in `indexes.js`** so that the question "which waiting jobs can this bench finish now?" costs little. The screen shows the **10 that have waited longest**. The question stands in `queue.js` and is right:

```js
jobs.find({ bench, status: "waiting", minutes: { $lte: minutes } }).sort({ takenOn: 1 }).limit(10)
```

The shop has 1200 open jobs, and somebody made an index on `bench` alone. **Change `prepare(db)` in `indexes.js`** so that this question costs little. You may keep **one** index: this collection is written to all day.

```json
{"_id": "K-0003", "bench": "B-2", "status": "waiting", "minutes": 60, "gadget": "Realme C67", "takenOn": "2026-02-02T04:56:00.000Z"}
```

`GET /next?bench=B-2&minutes=45` gives the jobs, oldest first, `[]` if there are none. `GET /meter` tells what the request before it cost:

```json
{"keys": 277, "looked": 277, "given": 10, "sortInMemory": true}
```

| In `/meter` | Means | Limit |
|---|---|---|
| `keys` | entries of the index it walked over | 40 |
| `looked` | jobs it fetched and looked at | as many as `given` |
| `sortInMemory` | it had to collect what fits and sort it by itself | `false` |

- The limits hold for **every bench**, busy or quiet, when `minutes` is 30 or more. A quiet bench has few jobs of its own among all the others.
- `GET /indexes` shows your index. The one on `_id` is always there and does not count.
