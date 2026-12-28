In June the schools of Ahmedabad order bus passes by the hundred. The printer needs twenty minutes for 500 of them; no page can wait that long for one answer. **Write the three routes in `prints.js`.** Everything else is ready: `server.js` listens on `process.env.PORT` and reads JSON bodies.

| Request | Answer |
|---|---|
| `POST /prints` with `{"school": "Navjivan School", "passes": 500}` | At once: `202`, `Location: /prints/1` and the print. `400` if `school` is not a text or is blank, or `passes` is not a whole number from 1 to 2000 |
| `GET /prints/:id` | `200` and the print as it is now |
| `GET /prints/:id/events` | `200` and the stream below |

An unknown id: `404`. An error's body is `{"error": "..."}`. A print:

```json
{"id": 1, "school": "Navjivan School", "printed": 0, "total": 500, "done": false}
```

**The stream** has `Content-Type: text/event-stream` and `Cache-Control: no-cache`. An event is a line, `data: ` and the print as JSON, then an empty line.

- First, at once: the print as it is now. Then an event each time **this** print moves on.
- After an event with `"done": true` the server ends the answer. That may be the first.
- When a page leaves, its listener on the printer goes too. Printing and other pages go on.

`printer.js` tells you of progress; `server.js` has routes to try it all. You may use `express` and Node's own modules.
