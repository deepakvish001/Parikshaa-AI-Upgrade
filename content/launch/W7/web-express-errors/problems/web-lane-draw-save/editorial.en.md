## The idea

`saveDraw` does not give you the result. It gives you a **promise**: "I will tell you later how it went." If nobody waits for it, two things are lost. The answer goes out before the draw is in the book. And when the book refuses, the error reaches nobody. Node does not let such an error pass: it ends the whole process, and every other caller is cut off too.

So the rule is short: **every promise is awaited, or handed on to someone who awaits it.**

## Step by step

**1. The single draw.** Without `await`, the answer is sent before the book has written anything. So wait first:

```js
app.post("/draws", async (req, res) => {
  await saveDraw(req.body);
  res.status(201).json(req.body);
});
```

If the promise is rejected, `await` throws, the line with `201` is never reached, and the promise of the route itself is rejected.

**2. No `try` needed.** Express 5 watches the promise that a route gives back. If it is rejected, Express calls `next(error)` for you, and the last function in the file answers `500`. That is why `GET /draws/:heat` has no `try` either. (Express 4 did not do this. Much advice on the net is still written for it.)

**3. The list.** `saveAll` looks right, for there is an `await` in it. But that `await` belongs to the small function inside. `forEach` calls it for each draw, gets a promise each time and throws it away. A plain loop waits:

```js
for (const draw of draws) await saveDraw(draw);
```

The draws are written one after the other, and the loop ends at the first refusal. If they may be written side by side, this is quicker:

```js
await Promise.all(draws.map((draw) => saveDraw(draw)));
```

`Promise.all` is rejected as soon as one of them is. Both fit this problem.

## Common mistakes

- **`await draws.map(…)`.** `map` gives a list of promises, and a list is no promise. `await` has nothing to wait for.
- **`Promise.allSettled` without a look at the results.** It is not rejected when a draw is refused. It gives you a report for each promise, and you must read it.
- **`try` and `catch` that only write to the log.** The error is caught, the function goes on, and the caller hears `201`. A `catch` must also decide the answer.
- **Answering first and saving after it.** Then the status is a guess. When the error comes, nothing can be taken back.

At work, the ESLint rule `no-floating-promises` of the `typescript-eslint` package finds promises that nobody waits for.

## The whole solution

[[code-tabs]]
