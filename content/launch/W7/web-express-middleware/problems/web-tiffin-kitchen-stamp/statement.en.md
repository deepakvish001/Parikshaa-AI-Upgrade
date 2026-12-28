Every steel lid of Annapurna Tiffins gets a printed label. The label printer in the kitchen now takes an answer only when it carries the kitchen's stamp: the header `X-Kitchen` with the value `Annapurna`.

Rohan began the work. He put a function at the top of `server.js` that sees each request, and writes the ones that change something to the log. Since then the lists still open, but whoever presses "Printed" waits and waits: the request is in the log, and **it never gets an answer**.

**In `server.js`, repair and finish Rohan's function**, so that every request gets its answer again and every answer carries the stamp.

| Request | Status | Answer |
|---|---|---|
| `GET /lids` | `200` | the list of lids |
| `GET /lids/9` | `200` | that lid |
| `GET /lids/5`, no such lid | `404` | `{"error": "No such lid"}` |
| `POST /lids/9/printed` | `204` | nothing; the lid now has `printed: true` |
| an address that has no route, as `/lid` | `404` | Express's own page |

The routes were right before, and they are right now. All five answers carry the stamp, and so does the answer to any other request.

**Example.** `GET /lids/9` answers with the header `X-Kitchen: Annapurna` and

```json
{"number": 9, "name": "Anil Kulkarni", "building": "Sai Krupa", "printed": false}
```

The lids are in `lids.js`, which you cannot change. The server listens on `process.env.PORT`.
