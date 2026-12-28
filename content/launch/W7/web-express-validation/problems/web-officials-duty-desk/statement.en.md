The duty desk keeps the list of the meet's officials. The routes in `server.js` are ready; it listens on `process.env.PORT`. Each route stands behind `validate({ params, query, body })` and reads only `req.valid`. **Write `validate.js`, the middleware, and `schemas.js`, the rules it is given.**

| Request | Field | Rule | If it is not sent |
|---|---|---|---|
| `POST /officials` | `name` | a text, not empty | a fault |
| | `role` | `"helper"`, `"judge"` or `"umpire"` | `"helper"` |
| | `active` | `true` or `false` | `true` |
| | `phone` | a text of 10 digits, or `null` | `null` |
| `PATCH /officials/:id` | the same four | the same rules | **stays as it is** |
| | `id` in the address | digits only, from 1 | |
| | `?preview=` | `true` or `false` | `false` |
| `GET /officials` | `?role=`, `?active=` | as for `POST` | no filter |

- Only `phone` may be `null`.
- Other fields in a body are left out, never saved.
- No body at all is a fault of the whole `body`. So is a `PATCH` with none of the four fields.
- In `req.valid`, `id` is a number, and `active` and `preview` are true or false, not texts.
- The routes do the rest: `404` for an official who is not there, and with `?preview=true` the answer shows the change but nothing is saved.

**A fault anywhere:** `400`, nothing changes, and one answer tells **all** the wrong places in address, query and body, each once, in any order, in your own words. `PATCH /officials/abc?preview=maybe` with `{"role": "boss"}`:

```json
{"errors": [{"at": "params.id", "message": "…"}, {"at": "query.preview", "message": "…"}, {"at": "body.role", "message": "…"}]}
```

You may use `zod`.
