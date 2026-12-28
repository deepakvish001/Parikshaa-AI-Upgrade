Offices in Hinjewadi order thirty lunches at once. Their programs send the whole list to `POST /bulk-orders`. A good list works. A faulty one gets `500` and "Something went wrong", so nobody there knows what to repair. And a list may be far too large.

**In `server.js`, make the server say what is wrong.** The function for errors is at the end already; fill it. `bulk-orders.js` cannot be changed.

| `POST /bulk-orders` gets | Status | Answer |
|---|---|---|
| good JSON of at most 2048 bytes | `201` | the order with its `id`, as now |
| a type that is not `application/json`, or no type at all | `415` | `{"error": "Send the order as application/json"}` |
| more than 2048 bytes | `413` | `{"error": "At most 2048 bytes"}` |
| JSON that is broken, as when the end is cut off | `400` | `{"error": "This JSON is broken"}` |

- **The type comes first, then the size.** Another type gets `415`, however large or broken the body is. Broken JSON that is too large gets `413`.
- `application/json; charset=utf-8` is JSON too.
- **Bytes are counted as they were sent**, spaces too. A `₹` takes three bytes.
- A refused order is not kept, and the next good one is taken.
- `GET /bulk-orders` stays as it is. Any other error stays a `500`.

**Example.** This body, cut off on the way, gets `400`:

```
{"office": "Mula Softworks", "lunches": [{"name": "Vaish
```

A good order always has `office` and `lunches`, so you need not check them.
