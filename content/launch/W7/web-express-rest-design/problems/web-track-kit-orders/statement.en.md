Schools in Lahaul and Spiti order shoes and bibs for the meet over a poor line. When no answer comes, the phone sends the order again, and it is packed twice. So an order now carries the header `Idempotency-Key`, a text that stays the same in every retry. **Finish `POST /orders` in `server.js`.** `orders.js` cannot be changed. The server listens on `process.env.PORT`.

The header `X-School` is always there. `GET /orders`, the school's orders, is ready.

| `POST /orders` with | Answer |
|---|---|
| a new key | `201` and the new order |
| a key of this school, the **same** order | the first answer again: `201`, same body |
| a key of this school, **another** order | `422` |
| no `Idempotency-Key` | `400` |
| a wrong order (the check is ready) | `400` |

- Only a new key makes a new order.
- An order is `item` and `quantity`, in either sequence.
- A `400` does not use up the key: the corrected order may use it.
- Two schools may choose the same key by chance. Each gets its order.
- The same order may arrive twice **at the same moment**. It is one order, and both get `201`.
- Errors are `{"error": "..."}`, in your own words.
- Memory is enough.

**Example.** `POST /orders` with `X-School: kaza`, `Idempotency-Key: kaza-shoes` and `{"item": "running shoes", "quantity": 12}` always gives

```json
{"id": 1, "school": "kaza", "item": "running shoes", "quantity": 12}
```
