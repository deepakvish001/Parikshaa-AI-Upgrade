At a sports meet's bib counter, runners fetch their number and bring it back. Faults are answered in many ways: a text, a `message`, even `500` for an unknown runner. **Mend `server.js` and `bibs.js`.** You cannot change `drawer.js` and `counter.json`, which hold the runners and boxes. The server listens on `process.env.PORT`.

| Request | Answer |
|---|---|
| `GET /runners/:id` | `200` and the runner |
| `POST /runners/:id/bib` | `201` and the runner, now with a `bib` |
| `DELETE /runners/:id/bib` | `204`, no body; the runner's `bib` is `null` again |

**Every** fault has one shape, `{"error": {"code": "...", "message": "..."}}`:

| Status | `code` | When |
|---|---|---|
| `400` | `bad_request` | `:id` is not digits only, as in `abc` |
| `404` | `not_found` | no such runner, or an address the API does not have |
| `409` | `conflict` | has a bib already; the group's box is empty; no bib to give back |
| `500` | `internal` | every other error, also from `drawer.js` |

- For `internal` the message is exactly `Something went wrong`. The others are your own texts.
- After a fault nothing has changed.

**Example.** Runner 8 has bib 141: `POST /runners/8/bib` gives `409` and

```json
{"error": {"code": "conflict", "message": "Tenzing Bhutia has bib 141 already"}}
```
