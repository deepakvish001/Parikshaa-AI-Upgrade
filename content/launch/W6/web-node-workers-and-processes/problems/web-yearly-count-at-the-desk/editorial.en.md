## The idea

Node runs your JavaScript on **one thread**. While `countVisits` holds 20,000 stamps against each other, that thread does nothing else: no request, no timer, no bell. `async` does not help. It makes a promise of the result, but the sum still runs on the same thread. A **worker** is a second thread with its own file, variables and event loop. The heavy sum goes there, and the main thread only waits for a message, which costs nothing.

## Step by step

**1. The worker's file.** It reads what it was given, counts, and sends the result:

```js
parentPort.postMessage(countVisits(workerData));
```

It imports `register.js` itself. A function cannot be sent over: `workerData` and messages are **copied**, and only data can be copied.

**2. A promise around the worker.** Whoever calls `yearlyCount` wants to `await` it. The worker speaks in events, so `new Promise` joins the two:

```js
worker.on("message", resolve);
worker.on("error", reject);
```

**3. The error.** If `countVisits` throws, the worker ends, and its `Worker` object gives the event `"error"`. Like every `"error"` event without a listener, it would end the whole server.

**4. One worker for one call.** Two people ask at once, two workers count, and each answer comes from its own worker. With one worker for all, the next message may be somebody else's count.

## Common mistakes

- **`setImmediate` or `setTimeout` around the sum.** It starts later, and blocks just as long.
- **`"./count-worker.js"` without the `URL`.** That is looked for in the folder where Node was started, not beside your file.
- **A worker for everything.** Starting one takes some 30 ms and a few megabytes. Reading a file or asking a database never needs one: that waiting is not done on your thread.

With hundreds of callers you would not start hundreds of workers either. A few that share the jobs come later in this chapter.

## The whole solution

[[code-tabs]]
