**Finish `server.js`** of a city bus API so that each old app gets a clear answer for an old address: `/bus/12A` is now `/routes/12A`. The new addresses work already.

| Asked for, with any method | Status | Answer |
|---|---|---|
| An address under `/bus/` | `308` | The header `Location`: the same address with `/routes/` in place of `/bus/` |
| `/lost-parcels`, or an address under it | `410` | The JSON below: this service has ended |
| Any other address we do not have | `404` | `{"error": "No such address"}` |

```json
{"error": "Lost parcels has ended", "ask": "Counter 4, Central Bus Stand"}
```

**In `Location`**, all that follows `/bus/` stays exactly as the phone sent it: the query too, and letters written with `%`, as in `Ring%20Road`. Do not look whether the route exists. The new address tells that itself.

**Example.** An old phone sends a complaint with `POST /bus/12A/complaints?lang=mr`. It gets `308` and `Location: /routes/12A/complaints?lang=mr`, and sends the same complaint there.

The new addresses must go on answering as they do today. The routes are in `routes.js`, which you cannot change. The server listens on `process.env.PORT`. You may use `express`.
