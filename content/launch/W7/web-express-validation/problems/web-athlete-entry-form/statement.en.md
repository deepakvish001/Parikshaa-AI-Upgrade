A district sports meet takes its entries through a small API. Good entries are fine. A bad one gets Express's own error page with status `500`, and some bad ones are even saved. **Finish `server.js`**: check each entry before it is saved.

**`POST /athletes`** takes three fields, all needed:

| Field | Rule |
|---|---|
| `name` | A text, not empty |
| `age` | A whole number from 8 to 18, both allowed |
| `category` | Exactly one of `run`, `jump`, `throw` |

- **A good entry:** save it and answer `201` with it.
- **A wrong entry:** answer `400` with `{"error": "..."}`, a text in your own words, and save nothing.
- `"12"` is a text, not a number: it is a wrong age.
- A request with **no body at all** is a wrong entry too.

`GET /athletes` is ready. It gives the saved entries, the oldest first.

Example: `POST /athletes` with

```json
{"name": "Meenakshi Pillai", "age": 12, "category": "jump"}
```

gets `201` and the same three fields back. With `"age": "12"` it gets `400`, and `GET /athletes` still gives `[]`.

The server listens on `process.env.PORT`. You may use `zod`; the starter already does.
