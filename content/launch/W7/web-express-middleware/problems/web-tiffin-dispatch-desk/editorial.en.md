## The idea

Reading a body is work that a stranger can make your server do. So it should not stand at the top for everyone, but on each route that needs it, **after** the question who is asking. A route takes its functions from left to right, and that line is the whole plan of the desk:

```js
app.post("/rounds", only("dispatcher"), express.json({ limit: 8192 }), …)
```

## Step by step

**1. What every request needs stands first.** One function makes the id, sets the header, keeps the id in `res.locals`, and writes the log line on `finish`. A refusal further down has all of it already.

**2. A function that makes the guard.** `only("rider", "dispatcher")` runs once, when the server starts, and gives back a middleware that remembers who is allowed. No role is `401`: we do not know you. Another role is `403`: we know you, and still no.

**3. Each route its own reader.** `express.json({ limit: … })` makes a middleware too, so the notes get a small one and the rounds a large one. An address without a route has none, and its body is never read as JSON.

**4. The end.** First the `404` for what nobody took, then the function with four parameters. `err.type` tells a body that is too large from one that is broken.

## Common mistakes

- **The reader before the guard.** A stranger with a broken body gets `400`, and the server has read up to 8192 bytes for him.
- **One reader at the top for all.** With the large limit anyone can send large notes; with the small one no round gets in.
- **Any known key is enough.** Then a rider can send out rounds.
- **A guard that knows one role.** Then the dispatcher cannot read the notes.

## The whole solution

[[code-tabs]]
