## The idea

A server is one program that keeps running between requests. A variable made **outside** the routes therefore lives on from one request to the next. And an address can have several routes: the **method** says whether somebody wants to look or to change something.

## Step by step

**1. Where the number lives.** Above the routes, once:

```js
let visitors = 0;
```

This line runs when the server starts, and not again. That is why every restart begins at `0`.

**2. Looking.** `GET` reads the number and leaves it alone. Browsers, previews and search engines send `GET` whenever they like, and nobody expects that something changes by it.

**3. Counting.** `POST` is the method for "do this":

```js
app.post("/visitors", (req, res) => {
  visitors += 1;
  res.status(201).json({ count: visitors });
});
```

In plain Node one function would hold both, with an `if` on `req.method`. Here each method has a route of its own.

**4. The status.** `res.status(201)` only notes the number, and sends nothing. It gives `res` back, so `.json(...)` can follow on the same line. Without it Express answers `200`.

## Common mistakes

- **`let visitors = 0` inside the route.** It is then made anew for each request, and every visitor is number 1.
- **Counting in `GET`.** The librarian opens the page five times and has five visitors more.
- **Only `res.status(201);`** with nothing after it. No answer is sent, and the caller waits.

## When memory is not enough

Here it is right that the number is gone in the morning. For books that people have borrowed it would be a disaster: a crash or a new version of the program also empties the memory. Such data belongs in a file or a database.

## The whole solution

[[code-tabs]]
