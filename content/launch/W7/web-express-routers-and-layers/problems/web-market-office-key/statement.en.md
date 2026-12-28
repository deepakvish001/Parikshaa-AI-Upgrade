The Sunday book market has one API for two kinds of people. Anybody may look at the stalls; the rent is for the market office alone, which sends a key. The office's routes are written, but they ask for no key and are not served yet. **Finish `office.js` and `server.js`.**

The key is in `process.env.OFFICE_KEY` and comes in the header `X-Office-Key`.

| Request | Who | Answer |
|---|---|---|
| `GET /stalls`, `GET /office-hours` | anybody | as now |
| `GET /office/dues` | office | `200` and the stalls that still owe rent |
| `POST /office/dues/3/paid` | office | `200` and `{"id": 3, "name": "Old Is Gold Novels", "due": 0}`, or `404` |
| `GET /office/calls` | office | `200` and `{"calls": 3}` |

- Under `/office/`, a request with no key or a wrong one gets `401` and `{"error": "Office key needed"}`, and changes nothing. This also holds for an office address that does not exist.
- With the right key, an office address that does not exist gets `404`.
- Any other unknown address, such as `/tea`, gets `404` and `{"error": "Not found"}`, with or without a key.
- To Express `/OFFICE/dues` is the same address as `/office/dues`. It must be just as closed.
- `calls` counts the requests under `/office/` that came with the right key since the server started, this one too, and no others.

`street.js`, `market.js` and `stalls.json` are given and read-only. The server listens on `process.env.PORT`. You may import `express`.
