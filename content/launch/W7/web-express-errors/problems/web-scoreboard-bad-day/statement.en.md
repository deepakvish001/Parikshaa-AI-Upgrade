The big scoreboard at a sports meet asks a small API for its numbers. When a sheet cannot be read, the board gets Express's own HTML error page, and once the whole ground read the inner words of an error. **Mend `server.js`** so that every fault gets one short JSON answer.

| Address | Sheet | When the sheet can be read |
|---|---|---|
| `GET /match` | `sheets/match.json` | `200` and the sheet |
| `GET /medals` | `sheets/medals.json` | `200` and the sheet |
| `GET /next` | `sheets/next.json` | `200` and the sheet |

- **A sheet cannot be read**, at any of the three addresses: `500` and exactly

```json
{"error": "Something went wrong"}
```

- After a fault, the other addresses go on working.
- An address the API does not have, such as `/weather`, stays a `404`.

`readSheet(name, done)` in `sheets.js` reads a sheet. It calls `done(error)` when it cannot, or else `done(null, sheet)`. You cannot change it, nor the sheets.

**Example.** `sheets/next.json` was cut off while it was being saved. So `GET /next` must give `500` and the JSON above, and `GET /match` still gives `200` and the match.

A colleague has begun: the part that answers errors is there, but nothing reaches it. The server listens on `process.env.PORT`.
