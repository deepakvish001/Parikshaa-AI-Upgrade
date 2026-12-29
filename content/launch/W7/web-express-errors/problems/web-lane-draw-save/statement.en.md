**Mend `server.js`** so that `201` is sent only when a lane draw is really saved, and a refused save never stops the server. You cannot change the book, `book.js`. The server listens on `process.env.PORT`.

`saveDraw(draw)` gives a promise. The book may **refuse**: then the promise rejects. It has room for two heats (`BOOK_ROOM`), so a third is refused. A heat already in the book may always get a new draw.

| Request | Body | Saved | Refused |
|---|---|---|---|
| `POST /draws` | one draw | `201` and the draw | `500` |
| `POST /sessions` | a list of draws | `201` and `{"saved": 2}`, how many | `500` |

- `201` means it is **in the book now**: the very next `GET /draws/:heat`, which is ready, finds it.
- `500` comes with `{"error": "Something went wrong"}`, which the last function in `server.js` sends already.
- If any draw of a list is refused, answer `500`. The other draws may be saved or not.
- After a refusal the server goes on.

The bodies are always right. `POST /draws` with

```json
{"heat": "200m-girls-1", "bibs": [118, 204, 131]}
```

gives `201` and the same draw.
