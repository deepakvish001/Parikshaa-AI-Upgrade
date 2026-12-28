## The idea

Two questions meet here. **What must happen whatever happens?** That belongs in `finally`. **What if an error reaches nobody?** Then the program no longer knows what state it is in: it writes down why, and ends.

## Step by step

**1. Open outside, work inside.** `try` starts after `openGate`. If opening fails, there is no gate to close, and the error goes to the caller by itself.

**2. Let `finally` close.** It runs after a `return` and after a `throw`. When it is done, the answer or the error goes on its way unchanged. So no `catch` is needed: `inspect` cannot mend a snapped rope, its caller must hear of it.

**3. Wait inside the `try`.**

```js
return await work(gate);
```

Without this `await` the function hands on a promise that is still working, `finally` runs at once, and the gate shuts in the middle of the work.

**4. The last words.** Node calls the listeners of `uncaughtException` for an error nobody caught. A rejected promise nobody caught becomes such an error too, so one listener is enough.

**5. Write, then leave.** `appendFileSync` comes back only when the line is in the file. `process.exit(1)` then stops everything at once and tells the shell, or whatever starts the program anew, that it failed.

## Common mistakes

- **Closing on the line after the work.** An error jumps over that line.
- **Writing with a callback or a promise, then `process.exit`.** The program is gone before the write has happened.
- **Logging and living on.** Half of some work was done, nobody knows which half. A fresh start is safer.

## The whole solution

[[code-tabs]]
