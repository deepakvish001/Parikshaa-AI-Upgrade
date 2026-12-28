## The idea

With plain Node one function receives **every** request, and you find out with `if` what was asked. With Express you make a list of **routes** instead. A route is a method, an address and a function. Express looks at the request and runs the function that fits.

## Step by step

**1. The app.** `express()` makes the server's list of routes, still empty. By convention it is called `app`.

**2. A route.** It reads like a sentence: on `GET /hours`, do this.

```js
app.get("/hours", (req, res) => {
  res.send("Open 8 am to 8 pm, closed on Monday");
});
```

By hand the same answer needs more lines, and each of them can be forgotten:

```js
if (req.method === "GET" && url.pathname === "/hours") {
  res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
  res.end("Open 8 am to 8 pm, closed on Monday");
}
```

`req` and `res` are still Node's own objects, so all you know about them still works. Express only adds to them, and `res.send` is one such addition.

**3. Listen.** `app.listen(process.env.PORT)` makes the `http` server and starts it. The port comes from outside, because the machine that runs the program decides which one is free.

**4. The rest is free.** The query is not part of a route's address, so `/hours?from=poster` finds the same route. If no route fits, Express answers `404` itself.

## Common mistakes

- **`res.end` out of habit.** The text arrives, but without a content type, so the browser has to guess. The `charset` that `res.send` writes is also what keeps the `₹` whole.
- **`app.use` for a route.** It takes every method, and `/hours/today` as well as `/hours`. Use `app.get` for a page that is read.
- **A fixed port,** as in `app.listen(3000)`. It works at home and nowhere else.

## The whole solution

[[code-tabs]]
