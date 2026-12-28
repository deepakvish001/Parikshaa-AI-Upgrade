## The idea

There are two functions here, and they run at different times. `portions({ max, of })` runs **once for each call in `server.js`**, when the server starts. The function it returns runs **for each request**.

So the place of a variable decides how long it lives and who shares it:

- at the top of the file: one for all the limits
- inside `portions`: one for each limit
- inside the returned function: new for each request

The count must outlive a request and belong to one limit, so it lives in the middle. The returned function still sees it after `portions` has ended. This is called a closure.

## Step by step

**1. The options.** `{ max = 1, of }` uses the 1 only when `max` was not given. A `0` stays `0`.

**2. The count.** A `Map` from customer to number, made in `portions`. Someone who is not in it has 0.

**3. The request.** No customer: `400`. Limit reached: `429`, which means "too many requests". Else add one and call `next()`.

## Common mistakes

- **The `Map` at the top of the file**, with the name of the sabzi in the key. It works until two limits have the same name: then lunch eats up the portions of dinner.
- **`max || 1`** turns 0 into 1, and paneer is given out after all.
- **No `return` before the `429`.** The code runs on to `next()`, and the refused portion is served all the same.

## The whole solution

[[code-tabs]]

At work, the package `express-rate-limit` is used in this way: you call it with options and get a middleware.
