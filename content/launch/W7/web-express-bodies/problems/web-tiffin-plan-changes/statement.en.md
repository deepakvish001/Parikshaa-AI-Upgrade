**In `server.js`, repair `PUT /plans/:id` and write `PATCH /plans/:id`** for a daily tiffin plan: rotis, rice or not, and a note for the cook. `PUT` sends the whole plan, `PATCH` only the change. Today `PUT` saves whatever comes, even `null` rotis or another `id`. `plans.js` cannot be changed; its `fits()` says whether `rotis`, `rice` and `note` are all good.

| Field | Good values | Left out of a `PUT` | Left out of a `PATCH` |
|---|---|---|---|
| `rotis` | a whole number, `0` or more | `400` | stays |
| `rice` | `true` or `false` | `400` | stays |
| `note` | any text, or `null` for no note | becomes `null` | stays |

- **All good:** `200` and the whole plan as it is now.
- **A value is not good:** `400` and `{"error": "…"}` in your own words. Nothing changes, not even other fields.
- **No plan has this id:** `404` and `{"error": "No such plan"}`, whatever the body says.
- A field sent as `null` is not left out. For `rotis` and `rice`, `null` is not good.
- Ignore everything else in the body, without an error. The `id` never changes.

`PATCH /plans/1` with `{"rotis": 3}` answers:

```json
{"id": 1, "rotis": 3, "rice": true, "note": "Less oil"}
```

The app always sends a JSON object.
