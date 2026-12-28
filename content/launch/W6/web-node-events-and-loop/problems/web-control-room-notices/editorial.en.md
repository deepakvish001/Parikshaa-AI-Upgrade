## The idea

JavaScript never breaks into running code. Whatever has to wait stands in a queue, and Node empties the queues in a fixed order: first `process.nextTick`, then the promises, and only when both are empty does it go on to the timers.

## Step by step

**1. `atOnce` is `process.nextTick(fn)`.** Its queue is looked at as soon as the running callback has ended, before the promises. Calling `fn()` directly would be too early: `lamp on` still has to be printed.

**2. `soon` is `queueMicrotask(fn)`.** This is the very queue in which every `.then` waits, so the order is simply the order of standing in line.

**3. `later` is `setTimeout(fn, 0)`.** A timer gets its turn from the event loop, and the loop moves on only when the two queues are empty. A promise job that adds another job makes it wait longer: that is why even a long chain is over first.

**4. And `await`?** Up to its first `await` an async function is plain code: `Ravi sets out` comes at once. The rest of the function waits in the promises' queue, exactly like a `.then`.

One trap: at the top level of an ES module the promises come before `nextTick`, since the module's own code already runs as a promise job. That is why `main.js` starts from the callback of `readFile`.

## Common mistakes

- **`nextTick` for `soon`.** It jumps the queue: promises that waited longer are overtaken.
- **`later` as one or two promise steps.** It works until someone has a chain with three.
- **Everything in `nextTick`.** If its functions keep adding new ones, no timer and no file ever gets a turn.

## The whole solution

[[code-tabs]]
