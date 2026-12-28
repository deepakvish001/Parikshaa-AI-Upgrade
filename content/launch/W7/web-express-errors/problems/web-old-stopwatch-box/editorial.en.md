## The idea

A route calls `read`, and `read` starts a timer and returns. So does the route: it is over after a moment, and nothing has gone wrong yet. When the timer calls your function 20 ms later, the route and everything around it have ended. An error thrown **now** has nobody above it but Node, and Node ends the process.

Express hears of an error in two ways only: the route throws it (or its promise is rejected), or someone calls `next(error)`. So bring the news **back into the route**, and let everything that can throw happen there.

## Step by step

**1. One small bridge.** It changes the callback into a promise, and nothing else:

```js
function readText(lane) {
  return new Promise((resolve, reject) => {
    read(lane, (error, text) => (error ? reject(error) : resolve(text)));
  });
}
```

A promise is settled once. If a sticking button calls `done` again, the second `resolve` or `reject` does nothing. So "only the first call counts" costs no line of code.

**2. Do the work after the `await`.** `toMs` may throw. Here that is harmless:

```js
return { lane, timeMs: toMs(await readText(lane)) };
```

We are in an `async` function again, so the throw becomes a rejected promise, and Express 5 takes it to the handler: `502`.

**3. An unknown lane.** Look into `lanes` before you ask the box. That is the caller's mistake (`404`), not one of the box (`502`: we asked someone behind us and got nothing we can use).

**4. The list.** All lanes are read at the same time. Each one has its **own** `try`, which turns a fault into `null`. `Promise.all` then waits for promises that are never rejected, and gives the answers in the order of `lanes`.

## Common mistakes

- **`try` around `read(…)`.** It guards the start of the timer, not what comes later. When the callback runs, the `try` is over.
- **`resolve(toMs(text))` inside the callback.** A promise catches only what its function throws straight away. The callback runs later, so this throw still ends the process.
- **`next(error)` for the error, but `toMs` left bare.** The fault you were told about is handled, the one you make yourself is not.
- **`res.json(…)` inside the callback.** The second call answers a second time. Express throws `ERR_HTTP_HEADERS_SENT`, once more inside a callback.
- **`Promise.all(lanes.map(timeOf))`.** One loose cable, and the whole list is a `502`.

Node has this bridge ready: `promisify` from `node:util` does it for every function whose callback takes `(error, value)` last.

## The whole solution

[[code-tabs]]
