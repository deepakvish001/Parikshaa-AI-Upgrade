A customer's daily plan says how many rotis, rice or not, and a note for the cook. In the app, "My plan" sends the whole plan with `PUT`; small buttons, such as "one roti less", send only the change, with `PATCH`. But `PATCH` does not exist yet, and `PUT` writes down whatever comes, even `null` rotis or another `id`.

**In `server.js`, repair `PUT /plans/:id` and write `PATCH /plans/:id`.** `plans.js` cannot be changed; its `fits()` says whether `rotis`, `rice` and `note` are all good.

| Field | Good values | Left out of a `PUT` | Left out of a `PATCH` |
|---|---|---|---|
| `rotis` | a whole number, `0` or more | `400` | stays |
| `rice` | `true` or `false` | `400` | stays |
| `note` | any text, or `null` for no note | becomes `null` | stays |

- **All good:** `200` and the whole plan as it is now.
- **A value is not good:** `400` and `{"error": "…"}` in words of your own. Nothing changes, not even the other fields of that request.
- **No plan has this id:** `404` and `{"error": "No such plan"}`, whatever the body says.
- A field sent as `null` is not left out. For `rotis` and `rice`, `null` is not good.
- Everything else in the body is ignored, without an error. The `id` never changes.

**Example.** `PATCH /plans/1` with `{"rotis": 3}` answers:

```json
{"id": 1, "rotis": 3, "rice": true, "note": "Less oil"}
```

The app always sends a JSON object.
