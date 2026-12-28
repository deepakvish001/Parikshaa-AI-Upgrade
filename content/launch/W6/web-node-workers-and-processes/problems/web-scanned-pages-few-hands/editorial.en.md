## The idea

A worker for each page would be simple, and with 500 pages it would be 500 threads that fight over a few processors. So a small number of workers share one list of waiting pages. The neat part: write the **day of one hand** as an async function, and start that function three times.

## Step by step

**1. One hand's day.** Take the next place in the list, read that page, come back for more:

```js
while (next < pages.length) {
  const place = next;
  next += 1;
```

Between looking at `next` and changing it there is no `await`, so two hands never take the same page. The result goes to `results[place]`. A short page may be done before a long one, and still the order is right.

**2. Handing over.** `postMessage(dots)` copies every byte. The second argument lists what changes its owner instead:

```js
hand.postMessage(dots, [dots.buffer]);
```

The memory now belongs to the worker, and our array is empty. This takes the same short time for any size. A `Buffer` made by `Buffer.from("...")` mostly shares its memory with others, and Node refuses to give that away.

**3. Message or error.** `once(hand, "message")` waits for the answer, and is rejected if the event `"error"` comes first. An error that a worker does not catch is its end. So write the error into the result, forget this hand, and let `??=` hire another one, only if a page is still waiting.

**4. The end.** An idle worker listens for ever, and Node stays alive with it. `terminate()` sends it home.

**5. When no worker is worth it.** Starting one takes some 30 ms, and each has its own memory. For a handful of small pages the sum is done sooner than the help has arrived.

## Common mistakes

- **`results.push`** gives the order in which the hands got ready.
- **No new hand after an error.** Three torn pages, and nobody is left to read the fourth.
- **`Promise.all` over the pages, each in a new worker.** All pages start at once.

At work `os.availableParallelism()` tells how many hands make sense, and `piscina` is a ready pool.

## The whole solution

[[code-tabs]]
