Annapurna Tiffins cooks for some flats in Pune. The kitchen's tablet shows one customer's card: how many rotis, which area. The list at `GET /customers` works. The address of one card, `GET /customers/:id`, always answers `200` with nothing in it, even for a customer who is on the list.

**In `server.js`, repair `GET /customers/:id`.** The customers are in `customers.js`, which you cannot change.

| Request | Status | Answer |
|---|---|---|
| `GET /customers/12` | `200` | the customer whose `id` is 12, as it is in the list |
| `GET /customers/8`, nobody has that id | `404` | `{"error": "No such customer"}` |
| `GET /customers/12abc`, not an id at all | `404` | the same error |

The `id` in the address must be the whole id of a customer, not only a part of it. A customer's place in the list says nothing about the id: number 12 is second in the list today, and other customers may come tomorrow.

**Example.** `GET /customers/12` answers:

```json
{"id": 12, "name": "Imran Shaikh", "area": "Camp", "rotis": 6}
```

The server listens on `process.env.PORT`; that line is there already.
