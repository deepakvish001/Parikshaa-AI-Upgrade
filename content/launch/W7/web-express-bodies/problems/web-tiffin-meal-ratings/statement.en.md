**In `server.js`, make `POST /ratings` work** (a meal rating: stars and a note), also when no JSON comes. Today every rating gets `500`, and the log says that `stars` cannot be read from `undefined`. `GET /ratings` works.

**In `server.js`, make `POST /ratings` work**, also when no JSON comes.

| Request | Status | Answer |
|---|---|---|
| `POST /ratings` with a JSON body | `201` | the rating: its `stars` and its `note` |
| `POST /ratings` with no body and no type | `400` | `{"error": "Send the rating as JSON"}` |
| `POST /ratings` with a body of another type, such as `text/plain` | `400` | the same error |
| `GET /ratings` | `200` | all ratings kept so far, the oldest first |

- JSON comes with the header `Content-Type: application/json`. Without it a body does not count, even when its text looks like JSON.
- Both fields are kept as they were sent. `0` stars is a rating too, and so is one with an empty note.
- After a `400`, nothing is kept.

**Example.** This body is sent to `POST /ratings`:

```json
{"stars": 4, "note": "Dal was hot, rotis were cold"}
```

The status is `201`, and the answer is the same JSON.

The phone always sends both fields, so you need not check them.
