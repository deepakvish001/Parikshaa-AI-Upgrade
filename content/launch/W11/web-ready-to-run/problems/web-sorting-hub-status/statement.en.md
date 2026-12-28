The sorting hub in Nagpur runs three copies of one server. A gateway stands before them and asks each copy two questions, again and again. If `/health` fails, it **stops that copy and starts it afresh**. If `/ready` says no, it **sends the copy no work for now** and asks again soon.

Last night the database went away for a minute. All three copies were started afresh, over and over, and none of them came up. **Mend `server.js`.** `/belts` is right already.

| Request | The question | Yes | No |
|---|---|---|---|
| `GET /health` | Is this program alive? | `200` `{"status": "ok"}` | it does not answer at all |
| `GET /ready` | Can this copy do its work now? | `200` `{"ready": true}` | `503` `{"ready": false}` |

- The copy can do its work when the database answers. Nothing else is needed.
- The server listens on `process.env.PORT` **from the start**, also when the database is not there yet. It may come much later, and `/ready` then turns to yes without a new start.
- In the middle of the night the database can go away, come back, and go away again. `/ready` always says how it is **now**. All that time `/health` stays `200`.
- The answers hold these fields and nothing more. The database's own error names its address and its password.

`database.js` is given: `connect()`, to be called once, and `ping()`. Its two addresses `/rehearsal/away` and `/rehearsal/back` take the database away and bring it back; leave their line in `server.js`. You may use `express`.
