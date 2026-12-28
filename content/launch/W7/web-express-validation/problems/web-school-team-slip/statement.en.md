Schools send a slip for each team. When a slip is wrong, the API names one mistake at a time, so a school with a slow line sends the same slip four times. **Finish `POST /teams` in `server.js`**: one answer must name every wrong field.

| Field | Rule |
|---|---|
| `school` | A text of at least 3 characters |
| `code` | A text of exactly 4 capital letters, A to Z |
| `players` | A whole number from 5 to 15 |
| `captain` | A text, not empty |

- **A right slip:** `201` with the saved team, as `add(slip)` in `register.js` returns it.
- **A wrong slip:** save nothing and answer `400` with `error`, a text, and `fields`, an object:
  - The names in `fields` are **exactly the wrong fields**. A right field is not there at all.
  - Each has **one text**, even when the field breaks two rules.
  - A missing field is wrong. With no body at all, all four are wrong.

Example: `school` is `"GH"`, `players` is `3`, the rest is right:

```json
{
  "error": "Please mend the slip",
  "fields": {
    "school": "At least 3 characters",
    "players": "A team has 5 to 15 players"
  }
}
```

All the texts are your own. The rules in the starter are right, and `GET /teams` is ready. The server listens on `process.env.PORT`. You may use `zod`.
