At the sports meet every food stall has a number plate, such as `T-07`, chosen by the volunteer at the gate. The first API went wrong twice: a stall sent again on a poor line stood in the list two times, and a program that only opened every link emptied the list. **Rewrite `server.js`** with these four addresses and no others. The first stalls are in `stalls.js` (read-only). The server listens on `process.env.PORT`.

| Request | Answer |
|---|---|
| `GET /stalls` | `200`, the list, in any order |
| `GET /stalls/:plate` | `200`, the stall |
| `PUT /stalls/:plate` | the stall as it is now: `201` if this plate was not there, `200` if it was |
| `DELETE /stalls/:plate` | `204`, no body |

- A stall has exactly these fields: `plate`, `owner`, `food`, `phone`, `tables`.
- `PUT` sends the **whole** stall, always with `owner` and `food`. A missing `phone` is `null` and a missing `tables` is `0`, whatever stood there before.
- The plate in the address counts, never a `plate` in the body.
- The same `PUT` again changes nothing more. A `GET` never changes anything.
- `GET` or `DELETE` of a plate that is not there (any more): `404` and `{"error": "..."}`, in your own words.
- `POST /stalls` and `GET /stalls/:plate/remove` are gone: `404`.

**Example.** `PUT /stalls/T-31` with `{"owner": "Nasreen Bano", "food": "poha", "tables": 3}` gives `201` and

```json
{"plate": "T-31", "owner": "Nasreen Bano", "food": "poha", "phone": null, "tables": 3}
```
