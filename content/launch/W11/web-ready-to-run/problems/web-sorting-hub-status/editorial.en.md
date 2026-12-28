## The idea

Two questions sound alike, but a "no" to each leads to a different deed. So ask of every check: **what will happen when it fails, and will that help?**

- `/health` fails: the copy is started afresh. That helps when the program itself hangs. It does nothing for a database that is away. It only throws away three good programs.
- `/ready` fails: the copy gets no work for now. That is just right when the database is away.

So the database belongs in `/ready` alone.

## Step by step

**1. Health asks nobody.** The answer itself is the proof: a program that has died or hangs cannot send it.

```js
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});
```

**2. Ready asks each time.** `ping()` rejects when the database does not answer, so `try` and `catch` are the two answers. The status matters more than the body, because most gateways read nothing else: **503** means "not now, ask again".

**3. Listen first.** The starter had `await database.connect()` at the top of the file. With the database away, Node never reached `app.listen`. Nothing answered `/health`, so the copy was started afresh and got stuck at the same line. Call `connect()` without `await`, and the server is alive at once. It says honestly that it is not ready.

**4. Say little.** These addresses are often open to anyone. The error's text held a password. Send `{"ready": false}` and nothing more.

## Common mistakes

- **A flag that is set once.** `ready = true` after `connect()` is right until the database goes away. Then the gateway keeps on sending work that must fail.
- **`{"ready": false}` with status 200.** A person reads "no", the gateway reads "yes".
- **Asking too much in `/ready`.** If the SMS service is away but parcels can still be sorted, the copy is ready.

At work a `ping` also gets a time limit, since a database can stay silent instead of refusing.

## The whole solution

[[code-tabs]]
