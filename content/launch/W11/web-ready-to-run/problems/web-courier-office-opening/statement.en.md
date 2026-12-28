Our Ratnagiri office opens on Monday. Its server works on Meera's laptop, and nobody has asked more of it yet. **You have 30 minutes: make `server.js` ready.** Its routes answer rightly, but for `/ready`. You may use `express`.

**Settings.** Check them before anything is opened.

| Setting | Right when | If not given |
|---|---|---|
| `PORT` | a whole number from 1 to 65535 | wrong |
| `STORE_URL` | starts with `store://` | wrong |
| `STOP_LIMIT_MS` | a whole number from 100 to 10000 | `2000` |

Numbers are digits only. Empty, or only spaces, is not given. If any is wrong, log one line, level `fatal`, message `wrong settings`, with the names of all the wrong ones in the list `names`. Then exit with code 1.

**Ready.** The server listens from the start. The store may come later, and may go away again. `GET /ready` answers `200` `{"ready": true}` when the store answers now, else `503` `{"ready": false}`.

**Log.** Every line on standard output is one JSON object with `level`, `time` (as `toISOString` writes it) and `message`. Each request, once answered, has one line: level `info`, message `request`, with `method`, `path` and `status`. After the `?` stands a customer's phone number, and `STORE_URL` holds a password. The server never writes either of them.

**Stop.** On `SIGTERM`, let no new caller in, finish the requests that have begun, close the store, then exit with code 0. If that is not done after `STOP_LIMIT_MS`, exit with code 1.

**An error nobody caught.** `radio.js` is old. It can fail when its request was answered long ago, where no route can catch it. Then log one line, level `fatal`, message `uncaught`, with the error's message in `error`. After that, stop as above, but with exit code 1.

`node opening.js monday` plays a day from `days.js` and says how it went.
