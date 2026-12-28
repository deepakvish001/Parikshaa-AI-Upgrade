## An answer that is not finished yet

A `Response` can go out while its body is still being made. The body is then a `ReadableStream`, and the handler returns at once:

```ts
const lines = new ReadableStream<Uint8Array>({
  async pull(controller) { … },
  cancel() { … },
});
return new Response(lines, { headers });
```

`pull` is called whenever there is room for another piece. It waits for one call, puts one line in, and is done until it is called again. So nothing is collected in memory, and a slow listener simply makes the calls to `pull` rarer.

The first version awaited everything **before** the `return`. That is the difference: what is awaited before it holds the whole answer back, what is awaited inside the stream holds back only the next line.

## Why lines

The network does not keep pieces apart. Two lines may arrive together, or half of one. So the receiver needs a mark, and a line break is a good one: `JSON.stringify` never leaves a real line break inside a value, it writes `\n` as two signs. That is also why a line put together by hand is dangerous. This form is called NDJSON, JSON with a line break after each value.

## Three ways to end

- **The day is over.** `next()` gives `null`: close the radio, close the stream.
- **The radio fails.** The status 200 is long gone, so there can be no 500 any more. If the error leaves `pull`, the connection breaks, and nobody can tell that from a bad network. A last line says what has happened, and the answer ends in good order.
- **The listener leaves.** Then nobody calls `pull` again, and the lines after the loop are never reached. Only `cancel` hears of it.

The third one is forgotten most often, because everything works. The server only gets slower from day to day: a radio, a database connection or a paid answer of a language model goes on for people who have closed the page long ago.

## Another way

An `async` generator reads more simply: a loop with `yield`, and `finally` for tidying up. But a generator that is waiting for the next call cannot be stopped in the middle, so its `finally` comes late. `request.signal` tells you that the listener has gone, and there the radio can be closed at once.

## When it is the right tool

For news in one direction, a handler that streams is enough: progress of a long job, a log, the words of a model. If a page only has a slow part, take `Suspense`; Next.js then does the streaming for you.

[[code-tabs]]
