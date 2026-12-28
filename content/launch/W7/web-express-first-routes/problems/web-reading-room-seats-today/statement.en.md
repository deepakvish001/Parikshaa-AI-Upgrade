In exam months the reading room is full by nine, so a tablet at the door gives out the seats. **Write `server.js`** to this contract; no request has a body.

| Request | Status | Answer |
|---|---|---|
| `GET /seats` | `200` | `{"free": [3, 4], "taken": [1, 2]}` |
| `POST /seats/take` | `201` | `{"seat": 3}`, the seat that is given |
| | `409` | `{"error": "No seat is free"}` |
| `POST /seats/leave` | `200` | `{"seat": 1}`, the seat that is free now |
| | `409` | `{"error": "Nobody is sitting"}` |
| `DELETE /seats` | `204` | nothing: the room closes, all seats are free |
| any other address or method | `404` | `{"error": "No such address"}` |

- **How many seats:** the environment variable `SEATS`, a whole number, at least 1. They are numbered 1, 2, 3 and so on.
- **Who comes** gets the **lowest** free number.
- **Who leaves** is always the reader who has **sat the longest**, so that everybody gets a turn.
- `free` goes from the lowest number to the highest. `taken` is in the order in which the readers sat down.

With 4 seats: two readers come and get 1 and 2. One leaves: seat 1. The next one gets 1 again, and `taken` is `[2, 1]`. Seat 2 leaves next.

Keep it all in memory: a restart frees all seats. `app.delete` works as `app.post` does. The server uses `express` and listens on `process.env.PORT`.
