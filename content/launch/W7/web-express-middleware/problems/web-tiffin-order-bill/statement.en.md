In the app of Annapurna Tiffins a customer sees an order, orders the same again, and opens the bill. Tushar changed one digit in the address and read the order of a neighbour. He pays for the whole month at once, and still his own bill asks him for 77 rupees.

**In `server.js`, repair the four routes.** Their last functions, in `desk.js`, are right; they take the order from `res.locals.order`. `desk.js` and `orders.js` cannot be changed.

| Request | Status | Answer |
|---|---|---|
| `GET /orders/:number` | `200` | the order |
| `POST /orders/:number/again` | `201` | a new order, the same but for its number |
| `GET /orders/:number/bill` | `200` | from `billForOne`; for an order with `monthly: true` from `billForMonth` |

**All of them refuse in the same way.** The first fault that is found gives the answer:

| Fault, in this order | Status | Answer |
|---|---|---|
| the number is not written with digits alone, as `61a` or `61.0` | `400` | `{"error": "An order number has digits only"}` |
| nobody has ordered under it | `404` | `{"error": "No such order"}` |
| the order is not the caller's | `403` | `{"error": "This is not your order"}` |

The app sends the caller's name in the header `X-Customer`. The order is theirs when its `customer` is exactly that. Without the header it is nobody's.

A refused request adds no order.

**Example.** `GET /orders/62/bill` with `X-Customer: tushar` answers

```json
{"number": 62, "total": 0, "paid": "with the monthly plan"}
```
