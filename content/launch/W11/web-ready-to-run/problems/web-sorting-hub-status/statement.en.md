**Mend `server.js` so that `/health` and `/ready` answer different questions.** A gateway asks each copy both, again and again. If `/health` fails, it **stops that copy and starts it afresh**. If `/ready` says no, it **sends the copy no work for now** and asks again soon. Last night the database went away for a minute, all copies were restarted over and over, and none came up. `/belts` is right already.

| Request | The question | Yes | No |
|---|---|---|---|
| `GET /health` | Is this program alive? | `200` `{"status": "ok"}` | it does not answer at all |
| `GET /ready` | Can this copy do its work now? | `200` `{"ready": true}` | `503` `{"ready": false}` |

- The copy can do its work when the database answers. Nothing else is needed.
- The server listens on `process.env.PORT` **from the start**, also when the database is not there yet. It may come much later, and `/ready` then turns to yes without a new start.
- In the middle of the night the database can go away, come back, and go away again. `/ready` always says how it is **now**. All that time `/health` stays `200`.
- The answers hold these fields and nothing more. The database's own error names its address and its password.

`database.js` is given: `connect()`, to be called once, and `ping()`. Its two addresses `/rehearsal/away` and `/rehearsal/back` take the database away and bring it back; leave their line in `server.js`. You may use `express`.
