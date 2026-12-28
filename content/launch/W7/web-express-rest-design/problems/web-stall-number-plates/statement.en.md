At the sports meet every food stall has a painted number plate, such as `T-07`. The volunteer at the gate chooses the plate and sends the stall in. The first version of the API went wrong twice: on a poor line one stall was sent two times and stood in the list twice, and a program that only opened every link emptied the whole list. **Rewrite `server.js`** so that it has these four addresses and no others. `stalls.js` holds the first stalls; you cannot change it. The server listens on `process.env.PORT`.

| Request | Answer |
|---|---|
| `GET /stalls` | `200`, the list, in any order |
| `GET /stalls/:plate` | `200`, the stall |
| `PUT /stalls/:plate` | the stall as it is now: `201` if this plate was not there, `200` if it was |
| `DELETE /stalls/:plate` | `204`, no body |

- A stall has exactly these fields: `plate`, `owner`, `food`, `phone`, `tables`.
- What `PUT` sends is the **whole** stall. `owner` and `food` are always sent. Without `phone` it is `null`, without `tables` it is `0`, whatever stood there before.
- The plate is the one in the address. A `plate` in the body does not count.
- The same `PUT` sent again changes nothing more.
- No `GET` changes anything.
- `GET` or `DELETE` of a plate that is not there, or not there any more: `404` and `{"error": "..."}`, in your own words.
- `POST /stalls` and `GET /stalls/:plate/remove` are gone: `404`.

**Example.** `PUT /stalls/T-31` with `{"owner": "Nasreen Bano", "food": "poha", "tables": 3}` gives `201` and

```json
{"plate": "T-31", "owner": "Nasreen Bano", "food": "poha", "phone": null, "tables": 3}
```
