The print queue of an exam cell. People bring jobs, printers ask for work. In this text a printer is a worker.

The server and the database are written. **You change `{{main}}` and nothing else.** The tables are yours to make.

## What it must do

| Request | Right answer | Wrong answer |
|---|---|---|
| `POST /jobs` with `what`, `priority`, and perhaps `after` | `201`, `job` (its id, a number) | |
| `POST /take` with `worker` | `200`, `job`, `what`, `try`, `until`. Nothing to do: `204` | |
| `POST /jobs/:id/done` with `worker` | `200`, `job`, `state`: `"done"` | `404` `no_such_job`, `409` `not_yours` |
| `POST /jobs/:id/failed` with `worker` | `200`, `job`, `state`: `"waiting"` or `"dead"` | the same two |
| `GET /jobs/:id` | `200`, `job`, `what`, `priority`, `state`, `tries` | `404` `no_such_job` |
| `GET /dead` | `200`, `jobs`: a list of ids | |

`state` is `"waiting"`, `"taken"`, `"done"` or `"dead"`. `tries` says how often the job was taken, and `try` is that number with this time counted in.

## Rules

1. The next job is the one with the greatest `priority`. Among equal ones it is the one that was added first, also when it has failed before.
2. A job with `after` may be taken `after` milliseconds from now, and not earlier.
3. Who takes a job has it for 30 seconds: `until` is now plus 30,000 milliseconds. At `until` it is no longer theirs, and another worker may take it at once.
4. `done` and `failed` count only from the worker who has the job at that moment. Everybody else hears `not_yours`, and nothing changes.
5. After a failed first try the job waits 10 seconds, after the second 20, then 40, then 80.
6. A job is taken 5 times at most. When the fifth try fails, or its 30 seconds are over, the job is dead: nobody gets it again.
7. The dead list stands in the order in which the jobs died, and at the same time by id.
8. One job is never with two workers, also when many ask in the same moment.
9. After a restart everything is as before: jobs, tries, waiting times, and who has what until when.

## What you are given

| Name | What it does |
|---|---|
| `{{now}}` | The time in milliseconds. This clock stands still, also over a restart, until the checks move it with `POST /clock` |
| `{{run}}` | Runs one statement that writes, and says how many rows it changed |
| `{{all}}` | Gives the rows of a `SELECT`, or of a writing statement with `RETURNING` |

The database is SQLite. Each statement takes a moment, and between two of them other requests run.
