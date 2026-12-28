## The idea

A middleware sees the request on its way in. The status and the time are known only at the end, when some route, or Express itself, has answered. So the function must begin its work now and finish it later: `res.on("finish", …)` keeps a function and runs it when the answer has been sent.

## Step by step

**1. On the way in.** `const start = now()` stands inside the middleware, so each request has its own. Then `next()`.

**2. At the end.** The function given to `finish` reads `res.statusCode` and `now() - start`. By now both are final, whether the answer was a `200`, the `404` of Express or a `410`.

**3. The address.** Inside `app.use("/old", …)` Express cuts `/old` off `req.url`, and puts it back only when that function calls `next()`. Here it answers, so at the end `req.url` is still `/pots`. `req.originalUrl` is never cut.

**4. The place.** The log stands above `express.json()`. When a body is broken, the reader stops the request there, and what stands below it never hears of it.

## Common mistakes

- **The line right after `next()`.** `next()` comes back while the kitchen is still working. The log then says `200` and `0ms` for nearly everything.
- **`res.statusCode` read on the way in.** It is `200` until someone changes it, so no error is ever seen in the log.
- **`req.path`.** It has no `?` and nothing after it.
- **The line in each route.** Then the answers that no route gives are missing, and those are the ones you look for.

## The whole solution

[[code-tabs]]

When the caller hangs up before the answer is sent, `finish` never comes; `close` always does. At work the package `morgan` writes such lines.
