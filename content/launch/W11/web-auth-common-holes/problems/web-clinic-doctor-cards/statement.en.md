The clinic's web page asks this API for its doctors. The page shows a name and a room, so nobody noticed that the answer holds the whole record, salary included. And when something fails, the error tells strangers how the clinic is built. **Repair `app.js`**; the other files are given.

**What goes out**

| Request | Answer |
|---|---|
| `GET /doctors` | `200`, a list of cards |
| `GET /doctors/:id` | `200`, one card |
| `POST /doctors/:id/bookings` `{"slot": "11:00"}` | `201`, `{"slot": "11:00", "doctor": <card>}` |
| `GET /me` | `200`, the profile of the doctor whose key is sent |

A **card** has exactly these fields, also when `doctors.json` gets new ones next month:

```json
{"id": 1, "name": "Dr Meera Nair", "speciality": "Children",
 "languages": ["Hindi", "Malayalam"], "room": {"number": "4", "floor": 1}}
```

A **profile** is the card with `phone` and `email`.

**When something goes wrong**

- An error with a status from 400 to 499 is meant for the caller. It keeps its status, and the body is only `{"error": "<its message>"}`.
- Every other error: `500` and `{"error": "Something went wrong", "ref": "<ref>"}`. The `ref` is a text, new for each fault. The log must hold this `ref` and the real message. Start the server with `DB=down` to see such a fault.

No answer has the header `X-Powered-By`. You may use `express` and `zod`.
