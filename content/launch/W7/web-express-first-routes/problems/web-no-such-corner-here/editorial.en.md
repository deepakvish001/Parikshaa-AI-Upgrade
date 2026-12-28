## The idea

Express asks your routes one after the other, from the top of the file. If one of them answers, the request is done. So a function that stands **below all routes** sees exactly the requests that nobody wanted. No list of unknown addresses is needed: the place in the file does the work.

## Step by step

**1. The bell.** Sometimes the status is the whole answer:

```js
app.post("/bell", (req, res) => {
  res.sendStatus(202);
});
```

`sendStatus` sets the status, sends its name as plain text (here `Accepted`) and ends the answer. `res.status(202)` alone only sets the number, and the caller would wait for ever.

**2. The last answer.** `app.use` without an address takes every method and every address:

```js
app.use((req, res) => {
  res.status(404).json({ error: "No such corner", method: req.method, path: req.path });
});
```

**3. What `req` knows.** `req.method` and `req.url` are Node's own. In plain Node you took the query off yourself, with `new URL(...)`. Express adds `req.path`, which is the address without it. There is also `req.originalUrl`, the whole address as it was asked, query included. That one is good for a log.

## Common mistakes

- **A new route at the very bottom.** Weeks later somebody adds a route below the last answer, just above `app.listen`. It is never reached, and it answers `404` although it is there.
- **`app.get` for the last answer.** An unknown `POST` then still gets the HTML page.
- **The JSON without `res.status(404)`.** The words say "no such corner", but the status says `200`. Programs look at the status first: with `fetch`, `response.ok` would be `true`.

At work this function is found near the end of almost every Express app, often in a file of its own.

## The whole solution

[[code-tabs]]
