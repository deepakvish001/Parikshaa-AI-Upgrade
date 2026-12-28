The registration desk of a sports meet refuses a wrong form in many shapes: zod's own text, Express's HTML page, a bare sentence. The schools' app can show none of them well. **Write `answerError` in `errors.js`**, the one error handler behind all routes. The other files are ready. The server listens on `process.env.PORT`.

Every error leaves in one shape:

```json
{"error": {"code": "invalid_input", "message": "Please correct the form", "fields": {"age": "At least 8"}}}
```

| What arrives | Status | `code` |
|---|---|---|
| a zod error with `status` 400 | 400 | `invalid_input` |
| a body that is not JSON | 400 | `broken_json` |
| a body over 2 KB | 413 | `body_too_large` |
| a broken `%`: `/athletes/%E0%A4%A` | 400 | `bad_address` |
| a `DeskError`, also for an unknown address | its own | its own |
| any other error with a `status` from 400 to 499 | kept | `refused` |
| everything else | 500 | `internal` |

- `fields` comes only with `invalid_input`: one text for **every** wrong field.
- `message` is a text of your own. But a `DeskError` keeps its message, and `internal` always says `Something went wrong`.
- `readInput` puts `status` 400 on the zod error of a caller's form. The desk's own data can be broken too: a bad row, a saved text cut in half. That is not the caller's fault, so 500.
- The badge printer's error has `status` 3, a number of its own.
