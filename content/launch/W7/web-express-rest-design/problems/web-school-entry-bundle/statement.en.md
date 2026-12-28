Schools send all their entries for the meet in one bundle. Today the first wrong entry stops the work half way: some are saved, some are not, and nobody knows which. **Finish `POST /entries/bundle` in `server.js`.** `register.js` and `meet.json` cannot be changed. The server listens on `process.env.PORT`.

The body is `{"entries": [...]}` with 1 to 50 entries. Anything else: `400` and `{"error": "..."}`. Else `207` and `results`, one for each entry, in the same order:

| `status` in a result | When |
|---|---|
| `201`, with `entry` | saved |
| `400`, with `error` | not an object with two texts, `athlete` and `event`, neither empty |
| `404`, with `error` | no such event |
| `409`, with `error` | the athlete is in this event already, or its `seats` are all taken |

- Good entries earlier in the bundle count like saved ones: the last seats go to the first.
- **All or nothing** with `?all=true`: if any entry has a fault, save nothing and answer `422` with `{"error": "...", "faults": [...]}`, only the results with a fault. Else `201` and `results`.
- Two bundles may arrive **at the same moment**. The rules still hold.
- Errors are in your own words.

**Example.** `{"entries": [{"athlete": "Mina Hansda", "event": "javelin"}, {"athlete": "Rohit Besra", "event": "chess"}]}` gives `207` and

```json
{"results": [
  {"index": 0, "status": 201, "entry": {"id": 3, "athlete": "Mina Hansda", "event": "javelin"}},
  {"index": 1, "status": 404, "error": "There is no event chess"}
]}
```
