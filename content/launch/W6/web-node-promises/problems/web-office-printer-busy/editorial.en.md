## The idea

Some failures pass by themselves: a busy printer, a slow network. For those it is worth trying again after a short pause. Others do not pass: without paper, the tenth ring fails like the first. So `tryAgain` has one question to answer after each failure: **again, or give up?**

With `await`, a failed promise becomes a thrown error. That lets you use the plain tools you know: a loop, `try` and `catch`.

## Step by step

**1. Try, and wait for the result inside the `try`.**

```js
return await job();
```

If it works, `return` ends the loop and the function.

**2. Decide in the `catch`.** Is it something other than busy, or was this the third try? Then `throw error` sends the same error on to the caller. This line comes before the pause, so nobody waits for nothing.

**3. Pause, then go round again.** The pause stands at the end of the loop, so it is reached only when another try will follow.

## Common mistakes

- **`return job()` without `await`.** Usually the two look the same from outside, but not inside `try`. Without `await` the function hands the promise over and leaves; the failure comes later, when your `catch` is no longer there. The printer is rung only once.
- **The other `setTimeout`.** The one you know from the browser takes a function and gives back a timer, not a promise. `await` has nothing to wait for and goes on at once. The one from `node:timers/promises` can be awaited.
- **Losing the last error.** A loop that simply runs out makes the function return `undefined`. The caller believes that the page was printed: `undefined sheets`.
- **A pause after the last try.** Nothing follows it. The person at the desk only gets the bad news later.

## At work

Programs that talk to other services do this every day, usually with a pause that grows each time (50, 100, 200 ms), so that a tired service can recover. Before you add it, ask whether the job may be done twice. Asking a busy printer again is harmless; paying a bill again is not.

## The whole solution

[[code-tabs]]
