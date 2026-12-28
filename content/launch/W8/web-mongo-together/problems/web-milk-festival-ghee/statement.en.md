Before Diwali the cooperative sells ghee to its members at a special price. Such a sale is a *drive*, with a fixed number of tins. A member gets one claim in a drive, for 1 to 3 tins.

At the start the database holds one collection, `drives`, with one document for each drive and nothing more:

```json
{ "_id": "diwali", "tins": 10 }
```

`tins` is the total. **Rewrite `drives.js`: `claim(id, member, tins)` and `showDrive(id)`.** How you store claims is up to you: new fields, new collections. Only the answers count. `server.js` (which also answers `400` to wrong input) and `db.js` are read-only.

**`POST /drives/diwali/claims`** with `{ "member": 14, "tins": 3 }`. The first row that fits counts:

| Case | Status | Answer |
|---|---|---|
| no such drive | `404` | `{ "error": "no such drive" }` |
| this member has claimed the same number already; nothing is taken again | `200` | the claim |
| this member has claimed another number | `409` | `{ "error": "already claimed" }` |
| fewer tins left than asked for | `409` | `{ "error": "not enough left" }` |
| otherwise a new claim | `201` | `{ "member": 14, "tins": 3 }` |

**`GET /drives/diwali`** gives `200`, or the same `404`. Claims stand in the order they came; with none it is `[]`:

```json
{ "total": 10, "left": 5, "claims": [{ "member": 14, "tins": 3 }, { "member": 9, "tins": 2 }] }
```

- `left` plus all claimed tins is **always** `total`, also with many requests at the same moment.
- **The power may go at any write.** That write and every later call fail until the program is started again; `500` is right meanwhile. Then the member simply asks again, and all must be as if nothing had happened.
- The hosting is a single server, so **transactions are not possible**.
