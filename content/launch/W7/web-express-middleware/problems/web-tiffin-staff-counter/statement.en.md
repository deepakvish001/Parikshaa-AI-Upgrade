A neighbour of Annapurna Tiffins opened the kitchen's stock list on his phone and then deleted an order, all without a password. From today some addresses are for staff alone.

**In `server.js`, close these addresses to everyone who has no staff key.** The routes are right and stay as they are; `data.js` cannot be changed.

| Address | For whom |
|---|---|
| `/kitchen` and every address below it | staff |
| `DELETE /orders/:id` | staff |
| `GET /orders/:id`, `/kitchen-tour` and all others | everyone, as before |

A request from staff has the header `X-Staff-Key`, and its value is the one in `process.env.STAFF_KEY`. Another value or no header at all is not staff: `401` and `{"error": "Staff only"}`, and nothing is changed.

- The key is asked for first. Without it `/kitchen/attic`, which has no route, and `DELETE /orders/99`, which nobody ordered, are `401`; with it they are `404` as before.
- Express opens the same route for `/Kitchen/Stock` as for `/kitchen/stock`, so that address is for staff too.
- The key will be changed now and then, so it must not be written in your code.

**Example.** `GET /kitchen/stock` without the header gets `401`. With `X-Staff-Key: hing-jeera-27`, which is the key here, it gets `200` and

```json
{"rice": 40, "toorDal": 12, "ghee": 3}
```
