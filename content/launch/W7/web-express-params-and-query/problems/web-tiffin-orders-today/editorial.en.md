## The idea

`/orders/:id` does not mean "an address with an id". It means "`/orders/` and one more piece, whatever that is". `today` is a piece too, so `/orders/today` fits, with `req.params.id` equal to `"today"`. Express tries the routes from the top of the file down, and the first one that fits and answers has the request. A fixed word must therefore stand **above** the route with the param.

## Step by step

**1. Write both new routes above `/orders/:id`.** Below it they are never reached, because `:id` has already answered with `400`.

**2. Filter.** `filter` gives a new list in the same order, and an empty one when nothing fits. That is the honest answer to "what is there to cook today?": nothing, `[]`, with `200`.

**3. Ask for the day inside the route.** The code of a route runs for each request, so `today()` is asked each time.

## Common mistakes

- **One route above, one below.** `/orders/today` works, and `/orders/pending` is still refused. Each fixed word needs its place above the param.
- **`const day = today()` at the top of the file.** That line runs once, when the server starts. The next morning the cook sees yesterday's orders.
- **Taking the digits check out of `/orders/:id`.** The check was never the fault, the place of the routes was. Without it `/orders/tomorrow` becomes "No such order", which hides a wrong address.
- **`404` for an empty list.** The address exists and the question was answered.

## The whole solution

[[code-tabs]]

The order matters only where two routes fit the same address. `/orders` never fits `/orders/today`, so it may stand anywhere.
