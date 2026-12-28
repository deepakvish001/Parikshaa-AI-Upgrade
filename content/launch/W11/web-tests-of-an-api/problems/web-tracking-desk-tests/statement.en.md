The tracking desk in Kollam books parcels and says where they are. `app.js` is right. `createApp()` gives a new desk with no parcels; it is an Express app that does not listen yet, so your test starts it. **Finish `app-test.js`**: green on every right `app.js`, red when one of these rules is broken.

| Request | Status | Answer |
|---|---|---|
| `POST /parcels` with `{"to": "Thrissur", "grams": 750}` | 201 | JSON: the parcel with `id`, `to`, `grams` and `status`, which is `"booked"`. The header `location` is `/parcels/` and the id |
| `GET /parcels/:id` | 200 | JSON: the same parcel, the same four fields |
| `GET /parcels/:id/slip` | 200 | Text: the id, ` to ` and the town. The `content-type` begins with `text/plain` |

**Not promised:** how an id looks (it is a text), that a parcel has no other fields, and what follows `text/plain` in the header.

- Let each server take any free port, as the starter does. Port 3000 may be taken.
- **The program must end by itself**, within 3 seconds, when a test is red too. `limit.js` ends it then, and that counts as a mistake. A server that still listens keeps it running.

`node --import=./limit.js app-test.js` ends with exit code 0 when all tests are green. The checks run your file with other copies of `app.js`: right ones, one of them written in another way, and copies with one bug. Use `node:test`, `node:assert/strict` and `fetch`; only `express` is installed.

Example: if the new parcel's id is `KLM-1`, then `location` is `/parcels/KLM-1` and its slip is `KLM-1 to Thrissur`.
