## The idea

A long job needs two answers. The first is given at once: `202`, "accepted, not done yet", with an address where one can ask. The second is news. A page could ask that address every few seconds, but it is cheaper to leave **one answer open** and write a line into it each time something happens. That is all that server-sent events are: a normal HTTP answer that ends late.

## Step by step

**1. Accept.** `startPrint` returns at once. Do not wait for the printer; send `202` and `Location`.

**2. Open the stream.** The headers, then the first event. A page that opens in the middle must not look empty until the printer moves:

```js
res.set({ "Content-Type": "text/event-stream", "Cache-Control": "no-cache" });
const send = (print) => res.write(`data: ${JSON.stringify(print)}\n\n`);
```

The empty line, so the second `\n`, tells the browser that the event is complete. `res.json` and `res.send` would end the answer, so here it is `res.write`.

**3. Listen, but only for this print.** The printer has one event for all prints. Compare the `id`.

**4. Two ways to an end.** The print is done: we call `res.end()`. Or the page is closed: nobody tells our code, but the response emits `close`. It does so in both cases, so one line is enough to clean up:

```js
res.on("close", () => printer.off("progress", onProgress));
```

**5. Already done.** Then no progress will ever come. Look at `done` after the first event as well, and end.

## Common mistakes

- **No `close`.** All tests are green. But each page that was ever opened leaves a function behind, and the printer calls them all, for ever. After a week the server is slow and its memory full.
- **`removeAllListeners` on `close`.** One page leaves, and all the others go silent.
- **Nothing on a finished print.** The page turns and turns, although all 500 lie on the table.
- **No look at the `id`.** With one school all is well. With two, each sees the other's numbers.

In the browser it is `new EventSource("/prints/1/events")`. When the answer ends, it connects again by itself, so the page calls `close()` when it reads `done`. On long quiet streams people also send a comment line, `: still here`, every half minute, so that no proxy between takes the line for dead.

## The whole solution

[[code-tabs]]
