The atlas of the library is a **reference book**: it is read here and never taken home. The desk's server refuses to lend it, and yet every evening the atlas is counted as out. **Mend and finish `server.js`.**

| Request | When | Status | Answer |
|---|---|---|---|
| `GET /desk` | always | `200` | `{"lent": 0, "godan": 2, "atlas": 1}` |
| `POST /lend/atlas` | always | `403` | `{"error": "Reference books stay here"}` |
| `POST /lend/godan` | a copy is on the shelf | `201` | `{"title": "Godan", "copies": 1}` |
| | no copy is left | `409` | `{"error": "No copy left"}` |
| `POST /give-back/godan` | a copy is out | `200` | `{"title": "Godan", "copies": 2}` |
| | none is out | `409` | `{"error": "No copy is out"}` |

- In `/desk`, `lent` is how many books are out now; `godan` and `atlas` are the copies on the shelf. `copies` is the number on the shelf **after** the request.
- `POST /give-back/godan` is not written yet.

**Refused means that nothing happens.** After a `403` or a `409`, `GET /desk` answers the same as before it.

**Each request gets one answer.** When a program tries to send a second one, Node throws an error and `ERR_HTTP_HEADERS_SENT` appears in the log. After your work it must never appear there.

`books.js` holds the two books. It is read only; the library may own more copies one day. The server uses `express` and listens on `process.env.PORT`.
