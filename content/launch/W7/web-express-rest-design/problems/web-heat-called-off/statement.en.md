Rain is coming down on the track in Shillong and heats are being called off. Today's API takes any word as a status, even for a heat that is over, and keeps no reason. **Finish `server.js`.** `heats.js` cannot be changed. The server listens on `process.env.PORT`.

| Request | Answer |
|---|---|
| `GET /heats/:id` | ready |
| `PATCH /heats/:id` `{"status": "running"}` | `200`, the heat |
| `POST /heats/:id/cancellation` `{"reason": "Track under water"}` | `201`, `Location` with this same address, the cancellation |
| `GET /heats/:id/cancellation` | `200`, the cancellation |

- A heat goes from `planned` to `running` to `finished`, one step at a time. A `PATCH` with the next status is done.
- A `PATCH` with the status the heat **already has** is `200` and changes nothing.
- A `planned` or `running` heat can be called off. Its status is then `cancelled`.
- Anything else, also a second cancellation: `409`, and nothing changes.
- `400`: the `PATCH` has no status, or one that is not `planned`, `running` or `finished` (so `cancelled` too); the cancellation has no reason, or only spaces.
- `404`: no such heat, or no cancellation to show.
- If several fit: `404` before `400` before `409`.
- Errors are `{"error": "..."}`, in your own words.
- `POST /cancelHeat` is gone: `404`.

**Example.** `POST /heats/h3/cancellation` with the reason above gives `201`, `Location: /heats/h3/cancellation` and

```json
{"heat": "h3", "reason": "Track under water"}
```
