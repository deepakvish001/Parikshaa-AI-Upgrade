The meet's results come from an old scanner, line by line, and leave as CSV. When the scanner jams, the district office gets something that is neither sheet nor error. **Rewrite the route and the error handler in `server.js`.** `sheets.js` and `office.js` cannot be changed. The server listens on `process.env.PORT`.

`openSheet(event)` gives one line at a time. Send each as it comes; never collect the sheet first.

**`GET /results/:event`**

| What happens | Answer |
|---|---|
| all goes well | `200`, `text/csv`, all lines |
| a jam before the first line | `500`, `application/json`, `{"error": "The sheet could not be made"}` |
| a jam later | the lines so far, then the connection is cut: no proper end, nothing glued on |
| the caller hangs up | stop reading, so the sheet is closed |

- At each jam the error's message goes into the log.
- Never try a second answer once one has begun: no `ERR_HTTP_HEADERS_SENT` in the log.
- The server goes on, even with several sheets at once.

**Example.** `office.js` plays the office. `POST /office/pull` with `{"event": "hurdles"}` fetches that sheet and tells what arrived. It jams after five rows:

```json
{"status": 200, "arrived": "broken", "rows": 5, "onlySheet": true, "sheetClosed": true}
```

With `"leaveAfter": 4` the office hangs up after four rows.
