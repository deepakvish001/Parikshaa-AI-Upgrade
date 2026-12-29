**Rewrite `desk.js`** of a repair shop, so that one gadget never has two open jobs and old pickup codes vanish by themselves. The other files are ready. `prepare()` runs at every start, when 300 closed and 15 open jobs are in the collection.

```json
{"_id": "K-0301", "serial": "SN-0301", "gadget": "Redmi Note 13", "takenOn": <date>, "open": true}
{"_id": "4417", "job": "K-0031", "expiresAt": <date>}
```

These are a document of `jobs` and one of `codes`, the pickup codes.

| Function | Used by | Gives |
|---|---|---|
| `openJob(job)` | `POST /jobs` | the job with `open: true`; `null` (`409`) if this `serial` has an open job |
| `closeJob(no)` | `POST /jobs/K-0301/close` | the job, now `open: false`; `null` (`404`) |
| `openJobs()` | `GET /jobs/open` | all open jobs, oldest `takenOn` first |
| `giveCode(code, no)` | `POST /codes` | nothing; the code is good for 30 minutes |
| `jobOfCode(code)` | `GET /codes/4417` | the job's number; `null` (`404`) for no such code or one past its time |

- A gadget may come back many times: any number of closed jobs, **never two open ones**, even if both counters press at once.
- `openJobs` looks at no more documents than it gives (`looked` in `GET /meter`).
- Closed jobs pile up for years, so no index on `jobs` but `_id_` holds them. `GET /indexes` says how many jobs the `largest` one holds.
- MongoDB itself takes away codes past their time. Its sweep comes about once a minute, sometimes later. `GET /sweep?minutes=31` tells which codes would be `left` by a sweep 31 minutes from now.
