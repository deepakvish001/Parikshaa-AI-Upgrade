## The idea

Two questions hide in "the first one". The first to **end**, or the first to **succeed**? Geyser C ends first, because it breaks. You want B.

| Tool | Gives a value when | Rejects when |
|---|---|---|
| `Promise.all` | all have succeeded: a list | the first one rejects |
| `Promise.allSettled` | all have ended: a list of objects | never |
| `Promise.race` | the first to end succeeded | the first to end rejected |
| `Promise.any` | the first one succeeds | all have rejected: an `AggregateError` |

None of the four stops anything. The other promises simply run on, and the gas burns. To stop work you need a signal.

## Step by step

**1. One controller for all.** You keep the `controller`, each geyser gets its `signal`. `controller.abort()` sends the event `abort`, and `geyser.js` listens for it with `addEventListener`, clears its timer and rejects. A signal is only a request: it works because the other side listens.

**2. The limit uses the same signal.** `setTimeout` calls `abort()` after `ms`. All geysers go off, so all promises reject, and `Promise.any` rejects too.

**3. Two reasons, one `catch`.** `Promise.any` rejects both when all are broken and when the time is up. `signal.aborted` tells you which it was.

**4. `finally` cleans up.** It runs on every way out: clear the timer, put out what is still on. `abort()` on a geyser that has finished does nothing.

## Common mistakes

- **`Promise.race` for `Promise.any`.** One broken geyser, and there is no hot water.
- **A limit that only rejects.** The caller gets the error, but the geysers burn on.
- **Asking for `AggregateError` to mean "all broken".** After the limit you get one too.

## At work

`fetch(url, { signal })` takes the same signal. For a plain limit there is a short form, `AbortSignal.timeout(ms)`. If your caller also has a signal, join them: `AbortSignal.any([callerSignal, AbortSignal.timeout(ms)])` aborts as soon as one of them does. When a visitor closes the page, the server can then stop the work that nobody will read.

## The whole solution

[[code-tabs]]
