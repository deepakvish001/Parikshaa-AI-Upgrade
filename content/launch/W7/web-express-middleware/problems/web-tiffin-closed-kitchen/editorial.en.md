## The idea

Express tries what is in your file from the top to the bottom, and stops where an answer is sent. So the **place** of a function decides what it can do. Above the routes it is a guard: it can stop a request before any route sees it. Below all routes it sees only what nobody took, and that is what a `404` means.

## Step by step

**1. The guard, above the order routes.** `app.use("/orders", …)` runs for `/orders` and for everything below it, so the extra roti is covered too. It looks at the method, since `GET /orders` must still work.

**2. Stop or pass on, never both.** When the kitchen is closed, send `503` and `return`. Else call `next()`. The `return` matters: without it the function goes on to `next()`, the route runs, and the order is kept although the caller was told no.

**3. The `404`, below everything.** `app.use` without an address takes every method and every address. No condition is needed, since a request comes here only when no route has answered. `req.originalUrl` is the whole address, with `?` and what follows.

## Common mistakes

- **Answer, then `next()` all the same.** The caller sees `503`, and the cook finds the order in the list.
- **A guard for every `POST`.** It stops `POST /kitchen/open` too, and the kitchen can never open again.
- **The `404` with `app.get`.** A `POST` or `DELETE` to a wrong address still gets the HTML page.
- **The `404` above the routes.** Then it answers all of them.

## The whole solution

[[code-tabs]]
