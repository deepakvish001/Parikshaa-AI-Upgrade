## The idea

Before writing a line, ask of each service: **is the page worth anything without it?** Without the seats, no. Without the news, yes. So the two failures are treated in two ways, and the answer says openly what is missing. An empty list would be a small lie: "the road is clear", when in truth nobody told us.

## Step by step

**1. One helper for one call.** It gives back the JSON, or throws an error that carries the status. Both offices use it.

**2. Ask both, then wait for both.** Two `await`s one below the other add their times. Start both first:

```js
const [seats, news] = await Promise.allSettled([
  ask(`${SEATS_URL}/trips/${part}`),
  ask(`${NEWS_URL}/trips/${part}`, { signal: AbortSignal.timeout(limit) }),
]);
```

`Promise.all` gives up at the first failure and throws the good half away. `Promise.allSettled` never fails: each result has a `status`, and a `value` or a `reason`.

**3. First the one that matters.** If `seats` was rejected, the page ends there: `404` when the office said so, else `502`.

**4. Then the one we can do without.** A rejected `news` becomes `null` and its name goes into `missing`. Its time limit belongs here too: news that comes too late is no better than none.

## Common mistakes

- **`Promise.all` for everything.** A sleepy news office closes the whole page.
- **One call after the other.** The answer is right, and takes twice the time.
- **`catch(() => [])`.** Short, and nobody can tell "no news" from "we do not know".
- **Starting both and awaiting the seats first.** If the news breaks while we wait for the seats, nobody is holding its error yet. Node calls this an unhandled rejection and **ends the program**. Handle a promise at the moment you start it.

At work such a page also counts how often a part was missing, so that somebody notices.

## The whole solution

[[code-tabs]]
