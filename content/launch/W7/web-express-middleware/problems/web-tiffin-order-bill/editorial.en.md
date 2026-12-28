## The idea

Three routes ask the same three questions, so each question is one small function, and the three stand in a list: `const yourOrder = [numberIsRight, orderIsThere, orderIsYours]`. Express takes such a list wherever it takes a function, and runs it from left to right.

The bill has a choice on top. Express has two ways on: `next()` goes to the next function of this route, and `next("route")` leaves the rest of this route out and looks for the next route that fits.

## Step by step

**1. The number.** `/^\d+$/` asks for digits from the first letter to the last.

**2. The order.** Look for it once, keep it in `res.locals.order`, and answer `404` when it is not there. The next functions need not search again.

**3. The owner.** By now there is an order, so its `customer` can be compared with `req.get("X-Customer")`. Without the header that is `undefined`, which equals no name.

**4. The bill.** `paidOnce` stands after the list. For a monthly order it calls `next("route")`, so `billForOne` is left out and the second route answers. It is the same request, so the order is still in `res.locals`.

## Common mistakes

- **`paidOnce` before the owner is known.** The jump leaves out everything that is still to come in this route, the owner too. Then a stranger reads every monthly bill.
- **`paidOnce` inside the shared list.** Then `GET /orders/62` jumps too, finds no other route, and Tushar's own order is a `404`.
- **`Number(…)` as the test for digits.** `Number("61.0")` is `61`.
- **The list left out on one route.** Reading is safe then, and a stranger can still order in your name.

## The whole solution

[[code-tabs]]

Many services answer `404` for another person's order too, so that a stranger does not learn which numbers exist.
