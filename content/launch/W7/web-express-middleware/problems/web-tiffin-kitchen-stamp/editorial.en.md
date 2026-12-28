## The idea

Express goes through your file from the top. A function given to `app.use` is one stop on that way: it gets the request, the answer and a third thing, `next`. At each stop there are two honest ends: send an answer, or call `next()` so that the request goes on to the next stop. Such a function is called a **middleware**.

For a `GET`, Rohan's function calls `next()`. For all others it does neither. It writes its line, returns, and Express waits for a sign that never comes. No error is shown, since nothing broke: the caller waits until it gives up.

## Step by step

**1. Stamp the answer.** `res.set("X-Kitchen", "Annapurna")` sends nothing yet. It writes the header on the answer that some route will send later.

**2. Pass every request on.** Only the log line depends on the method. `next()` is the last line of the function, outside any `if`, so no path through it can forget the request.

**3. Keep it above the routes.** A request that found its route is answered there and goes no further down. What stands at the top is seen by all: `GET`, `POST`, and also an address without a route. Express makes its own `404` page on the same answer, so the stamp is on that too.

## Common mistakes

- **The stamp in each route.** It works for these three. The `404` of an unknown address has no route, and tomorrow's new route will be forgotten.
- **`next()` first, the stamp after it.** By then the route has sent its answer, and a header can no longer be added: "Cannot set headers after they are sent".
- **The stamp only on the way of the `GET`.** The answer to a `POST` needs it too.
- **`next` without brackets.** That only names the function, and the request hangs as before.

## The whole solution

[[code-tabs]]
