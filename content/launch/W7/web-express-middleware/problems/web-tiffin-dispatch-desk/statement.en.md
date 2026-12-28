The dispatch desk of Annapurna Tiffins opens its server to everyone: customers leave notes for the riders, and the desk sends out rounds. But strangers read the notes, and send huge bodies that the server reads to the end.

**In `server.js`, finish the desk.** The three routes work; the function for errors is there to be filled. `desk.js` cannot be changed; its `roleOf(key)` says whose key it is.

| Request | For whom | Body at most | Good answer |
|---|---|---|---|
| `POST /notes` | everyone | 1024 bytes | `201`, the note |
| `GET /notes` | rider or dispatcher | | `200`, all notes |
| `POST /rounds` | dispatcher | 8192 bytes | `201`, the round |

The key comes in the header `X-Staff-Key`; today `dispatcher-key-here` or `rider-key-here`. **The key is asked for before the body is read**: without a good one the answer is `401` or `403`, however broken or large the body is.

| Fault | Status | `error` |
|---|---|---|
| no key, or one that nobody has | `401` | `Show your key` |
| the key of another role | `403` | `Not with this key` |
| body too large | `413` | `Too big` |
| broken JSON | `400` | `This JSON is broken` |
| any other request, whatever its body | `404` | `Nothing here` |

- **Every answer** has a header `X-Request-Id`, a text that no other request gets. Every error, also a route's own `400`, is JSON with `error` and that same text as `requestId`.
- **Every answer writes one line** with `console.log` when it is finished: method, whole address, status, id.

**Example.** `POST /rounds` without a key answers `401`,

```json
{"error": "Show your key", "requestId": "r-81"}
```

and the log says `POST /rounds 401 r-81`.
