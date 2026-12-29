**In `server.js`, make the server say what is wrong with a bad bulk order** sent to `POST /bulk-orders`. Today a faulty list gets `500` and "Something went wrong". Fill the function for errors at the end. `bulk-orders.js` cannot be changed.

| `POST /bulk-orders` gets | Status | Answer |
|---|---|---|
| good JSON of at most 2048 bytes | `201` | the order with its `id`, as now |
| a type that is not `application/json`, or no type at all | `415` | `{"error": "Send the order as application/json"}` |
| more than 2048 bytes | `413` | `{"error": "At most 2048 bytes"}` |
| broken JSON, as when the end is cut off | `400` | `{"error": "This JSON is broken"}` |

- **Type first, then size.** Another type gets `415`, however large or broken the body is. Broken JSON that is too large gets `413`.
- `application/json; charset=utf-8` is JSON too.
- **Count bytes as sent**, spaces too. A `₹` takes three bytes.
- A refused order is not kept, and the next good one is taken.
- `GET /bulk-orders` stays as it is. Any other error stays a `500`.

This body, cut off on the way, gets `400`:

```
{"office": "Mula Softworks", "lunches": [{"name": "Vaish
```

A good order always has `office` and `lunches`, so you need not check them.
