## The idea

The question "does this request have the key?" is asked in several places, so it is written once, as a function of its own. What differs is only **where you hang it**: `app.use` with an address puts it before a whole part of the site, and a name between the address and the last function of a route puts it before that one route.

## Step by step

**1. The function.** Compare `req.get("X-Staff-Key")` with `process.env.STAFF_KEY`. If they differ, answer `401` and stop. Else `next()`.

**2. The whole kitchen.** `app.use("/kitchen", staffOnly)` stands above the kitchen's routes. Express compares whole steps of the address: `/kitchen` and `/kitchen/attic` match, `/kitchen-tour` does not. It also ignores capitals, as the routes do.

**3. One route.** `app.delete("/orders/:id", staffOnly, …)` runs the functions from left to right. `GET` on the same address is another route and stays open.

## Common mistakes

- **`req.path.startsWith("/kitchen")`** compares letters, not steps, and locks the tour. With `"/kitchen/"` the tour is open again, but so is `/Kitchen/stock`: the route takes capitals, your comparison does not. Let Express compare the addresses for the lock as it does for the door.
- **The key on each kitchen route.** Then an address without a route says `404` to a stranger, and tells him which addresses exist. The next route may be forgotten.
- **`app.use("/orders", staffOnly)`** also closes `GET`, and customers cannot see their order.

## The whole solution

[[code-tabs]]
