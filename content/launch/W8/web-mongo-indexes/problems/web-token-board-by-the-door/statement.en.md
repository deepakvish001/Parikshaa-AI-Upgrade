By the door of the repair shop hangs a screen: which token is ready, and on which shelf. It asks the server again **every 5 seconds**, all day. A job carries long `notes` of the technician, and today every ready job is read whole for two small values.

**Rewrite `board.js`**: the index in `prepare()` and the question in `board()`. The answer must stay the same.

```json
{"_id": "K-0861", "token": 129, "status": "ready", "shelf": "B-7", "gadget": "Nokia 105", "notes": "Customer says it went off during a power cut. …"}
```

`GET /board` gives the first **12** jobs whose `status` is `"ready"`, lowest `token` first, with these two fields only; `[]` if nothing is ready:

```json
[{"token": 100, "shelf": "A-1"}, {"token": 102, "shelf": "D-8"}]
```

`GET /meter` tells what the request before it cost. Your limits:

| In `/meter` | Means | Today | Limit |
|---|---|---|---|
| `keys` | entries of an index it walked over | 60 | 20 |
| `looked` | whole jobs it fetched | 60 | **0** |
| `sortInMemory` | the database had to collect and sort | `false` | `false` |

- No two ready jobs have the same token, and each has a shelf.
- `POST /jobs/K-0861/shelf` with `{"shelf": "D-9"}` makes a job ready, `POST /jobs/K-0861/given` takes it off. The next `GET /board` must show it.
- Ask with `find`, not with `aggregate`: for an aggregation our practice database does not show this saving.
- `prepare()` runs at every start. The other files are ready.
