## The idea

The number is made once, at the top of the file, and needed again further down, in a route or in the `404`. It needs a place that belongs to **this one request**. Express has it: `res.locals`, an empty object that is new for each request and goes along with it from function to function.

## Step by step

**1. Make, keep, write.** A middleware makes the number with `randomUUID()` from Node's own `node:crypto`, keeps it in `res.locals.requestId`, sets the header and calls `next()`.

**2. Put it first.** `express.json()` is a middleware too. When a body is broken it does not pass the request on in the usual way: Express answers `400` at once. What stands below it never ran, so the number must stand above it.

**3. Use it.** The route and the errors read `res.locals.requestId`. The complaint is kept with it, so a later `GET` shows the old number in the JSON and its own in the header.

## Common mistakes

- **`let requestId` at the top of the file.** There is one such variable for the whole server. While the first request waits for `nextNumber()`, the second one writes its own number into it, and the first complaint is kept with the wrong one. Alone on your machine you never see it.
- **`randomUUID()` again in the route.** That is a second number, and it matches no header.
- **The number added to every JSON on the way out.** Then a complaint that is read later shows the number of the `GET`, and the desk looks for the wrong request.
- **One number made at the start.** It names the server, not the request.

## The whole solution

[[code-tabs]]

A counter works here as well, but it begins at 1 again after each restart, and then two requests share a number.
