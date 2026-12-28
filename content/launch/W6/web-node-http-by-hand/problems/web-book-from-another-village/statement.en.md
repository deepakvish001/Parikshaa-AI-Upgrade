A reader wants a book that our library does not have. **Finish `server.js`** so that our server asks the libraries of three villages and gives one answer. It listens on `process.env.PORT`.

`villages` from `villages.js` (read-only) is like `[{"name": "Devgaon", "url": "http://127.0.0.1:40123"}, …]`. At each `url` a server answers `GET /books?title=…`. Ask it with `fetch`.

| What the village answers | It means | In our answer |
|---|---|---|
| `200` and `{"title": "…", "copies": 2}` | it has the book | in `found` |
| `404` | it does not have the book | nowhere |
| any other status, broken JSON, or it hangs up | nobody knows | its name in `couldNotAsk` |

**Our answers**, all JSON with the content-type `application/json`:

| Request | Status | Answer |
|---|---|---|
| `GET /find?title=Boats%20of%20Kerala` | `200` | as below, also when no village has the book or none could be asked |
| `/find` without a title, or an empty one | `400` | `{"error": "..."}` |
| any other address | `404` | `{"error": "..."}` (written) |

```json
{"title": "Boats of Kerala", "found": [{"village": "Devgaon", "copies": 2}], "couldNotAsk": ["Sonpur"]}
```

- Both lists keep the order of `villages`.
- A title may hold `&`, `?`, `#`, `+` or Hindi letters, and must reach the villages whole.
- All villages are asked at the same moment, not one after another. `villages.js` logs a line when that happens.
