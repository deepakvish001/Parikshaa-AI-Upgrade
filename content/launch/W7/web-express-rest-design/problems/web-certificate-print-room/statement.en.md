At a sports meet in Guntur, one slow printer makes the certificates. The API says "ready" at once, so coaches open the link and find nothing. **Finish `server.js`** so that it says what is true. `printer.js` cannot be changed. The server listens on `process.env.PORT`.

| Request | Answer |
|---|---|
| `POST /prints` | `202`, `Location: /prints/1`, and the print, which waits now |
| `GET /prints/:id` | `200`, the print as it is now |
| `GET /certificates/:id` | ready |
| `POST /printer/turn` | ready: the printer does its next print |

A print is one of these three, with no other fields:

```json
{"id": 1, "status": "waiting"}
{"id": 1, "status": "printed", "certificate": "/certificates/1"}
{"id": 1, "status": "failed", "reason": "The name is too long for the paper"}
```

- A failed print makes no certificate, so the two numbers may differ. `reason` is the printer's `problem`.
- **Another method** at any of the four addresses: `405`, and `Allow` with every method that works there and no other, in any order. Where `GET` works, `HEAD` works too: name both.
- No such print or certificate, or any other address: `404`.
- Every `404` and `405` has the body `{"error": "..."}`, in your own words.

The bodies sent to you are always right.

**Example.** `POST /prints` with `{"name": "Shaik Rehana", "event": "Kho-kho, girls"}` gives `202` and the first form. After one turn of the printer, `GET /prints/1` gives the second.
