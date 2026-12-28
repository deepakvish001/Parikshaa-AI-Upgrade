## The idea

Your JavaScript runs on **one thread**. While a long loop runs, no timer fires and no file's callback is called. In a server, every visitor waits. So there are two kinds of long work:

- **Your own loop.** Cut it into pieces, and let the event loop go round between them.
- **Work Node gives away.** File work and `scrypt` run in a **thread pool** of 4 threads. They do not stop your code, but a fifth job waits in a queue, even if it only wants to read a small file.

## Step by step

**1. Give a real turn.** `setImmediate` comes back only after the loop has gone round. The one from `node:timers/promises` can be awaited:

```js
if (readings + 2 > READINGS_A_TURN) {
  await nextTurn();
  signal?.throwIfAborted();
  readings = 0;
}
```

**2. Count what costs.** One step of the search reads the day that comes in and the day that goes out: two readings.

**3. Look at the signal** at the start and after every turn. Only during a turn can anybody else abort it.

**4. Three hands, one queue.** Start the same async function three times. Each takes the next place, waits for its seal, and takes another. There is no `await` between reading `next` and raising it, so no page is taken twice. The answer goes to its page's place, so it does not matter who finishes first.

## Common mistakes

- **`await null` or `process.nextTick` between the pieces.** Promises and ticks are emptied before the loop moves on. The work is cut, yet nobody else gets a turn.
- **Batches of three with `Promise.all`.** One long page, and two hands stand idle until it is done.
- **`Promise.all` over all pages.** The pool is full, and every file read waits behind the seals.

For heavy sums that run for many seconds, people use `worker_threads`.

## The whole solution

[[code-tabs]]
