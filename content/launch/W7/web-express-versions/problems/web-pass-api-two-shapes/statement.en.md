Pune's bus passes get a new API, `/v2`. Old phones stay on `/v1`, which must not change. Today `/v1` keeps its own passes. **Rewrite `server.js`** so that both versions stand on `passes.js`, which holds and checks the passes and which you cannot change.

One pass, in `/v1` and in `/v2`:

```json
{"id": 1, "name": "Asha Kale", "zone": "A", "price": 450, "active": true}
```

```json
{"id": 1, "holder": "Asha Kale", "zones": ["A"], "pricePaise": 45000, "status": "active"}
```

| In both versions | Answer |
|---|---|
| `POST /passes` | `201` and the pass |
| `GET /passes` | `200` and a list of all |
| `GET /passes/:id` | `200` and the pass |

A `POST` sends its version's own fields, without `id` and `active` or `status`. A pass made in one version is seen in the other.

Only `/v2` has `POST /v2/passes/:id/pause`: `200` and the pass, now `"paused"`. In `/v1` it has `"active": false`. A pass with several zones has `"zone": "MANY"` in `/v1`.

**Errors**, for "No such pass":

- `/v1`: `{"error": "No such pass"}`
- `/v2`: `{"error": {"code": "not_found", "message": "No such pass"}}`

`passes.js` throws `not_found` (`404`) and `bad_pass` (`400`), with the message to send. A body that is not JSON: `400`, code `bad_json`, message `The body is not JSON`.

The server listens on `process.env.PORT`. You may use `express`.
