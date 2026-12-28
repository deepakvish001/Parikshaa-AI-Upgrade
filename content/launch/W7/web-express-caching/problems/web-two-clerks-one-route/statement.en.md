At the Lucknow depot two clerks open route 23. One raises the fare. The other still sees the old page, changes the last bus, saves, and the new fare is gone. **Finish `server.js`** so that nobody saves over a change they have not seen.

**`GET /routes/:no`** also sends an `ETag`: your own tag in double quotes, without `W/`. A changed route has another tag.

**`PUT /routes/:no`** gets the whole route as JSON, and in `If-Match` the tag that the clerk saw. The first row that fits is the answer:

| Case | Status | Answer |
|---|---|---|
| No such route | `404` | `{"error": "No such route"}` |
| No `If-Match` | `428` | `{"error": "..."}` |
| The tag is not that of the route now | `412` | `{"error": "...", "now": {...}}`: the route as it is, with its `ETag` |
| `readRoute(req.body)` gives `null` | `400` | `{"error": "..."}` |
| Else | `200` | the saved route, with its new `ETag` |

- `If-Match: *` means "whatever is there now": it fits every route that exists.
- Several clerks may press Save **at the same moment** with the same tag. One gets `200`, the others `412`. Saves of different routes all go through.

Example: `GET /routes/23` gives

```json
{"name": "Charbagh to Gomti Nagar", "fare": 20, "lastBus": "22:15"}
```

`routes.js` has `find`, `save` and `readRoute`; it is read-only and slow. The server listens on `process.env.PORT`. You may use `express` and Node's own modules.
