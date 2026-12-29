Interview, 30 minutes. **Write the API in `server.js`** where students apply for leave and teachers decide. The starter listens on `process.env.PORT` and has the MongoDB collection `leaves`, where everything is kept.

Every `200` and `201` but the list answers with the application as it is now. `roll` is a whole number, `from` and `to` are days in this form, `from` not after `to`, and `state` is `waiting`, `granted` or `refused`:

```json
{"id": "66c000000000000000000001", "roll": 27, "from": "2026-07-14",
 "to": "2026-07-16", "reason": "Sister's wedding", "state": "waiting"}
```

| Request | Answer |
|---|---|
| `POST /leaves` with `roll`, `from`, `to`, `reason` | `201`, header `Location: /leaves/<id>` |
| `GET /leaves/:id` | `200` |
| `GET /leaves?state=waiting&roll=27&after=<id>` | `200`, `{"items": […], "next": …}` |
| `PATCH /leaves/:id` with `to`, `reason` or both | `200` |
| `POST /leaves/:id/decision` with `{"decision": "granted"}` or `"refused"` | `200` |
| `DELETE /leaves/:id` | `204`, no body |

- **New:** `waiting`, whatever `state` was sent.
- **List:** newest first (greatest `_id`), five at a time; all three parts are optional. `next` is the last id on the page if more follow, else `null`; it comes back as `after`.
- **`409`:** `PATCH` or a decision after the first decision. Of several teachers at the same moment, one gets `200`.
- **Deleted:** gone for every route, but the document stays in `leaves`.
- **`404`:** no such application.
- **`400`:** a missing or wrong value, empty text, a broken id or JSON, another `state`.

Every error is `{"error": "…"}`.
