## The idea

JavaScript runs one piece of code at a time, and yet two orders can get in each other's way. The place where it happens is `await`.

When you call an async function, everything **up to its first `await`** runs at once and unbroken, like plain code. At the `await` the function steps aside, and other code runs. When it comes back, the world may have changed: what you looked at before is old news.

The starter looks at the gate, then waits 20 ms for the logbook, then takes the gate. In those 20 ms Bhim looks too, and the gate still seems free.

## Step by step

**1. Look and take together.** With no `await` between them, nobody can step in:

```js
if (holders.has(gate)) throw new Error(`${gate} is with ${holders.get(gate)}`);
holders.set(gate, keeper);
```

**2. Then wait as much as you like.** The logbook and the work come after, while the gate is already marked.

**3. Always give it back.** Put everything after the taking inside `try`, and free the gate in `finally`. That runs after an answer and after an error, and the error still reaches the caller.

**4. Use `return await`.** With `return work()` alone, `finally` would run while the work is still going on, and the gate would be free too early.

## Common mistakes

- **The refusal inside the `try`.** Then `finally` also runs for the keeper who was refused, and frees a gate that belongs to someone else. A third keeper walks in.
- **The logbook before the `try`.** If writing fails, the gate stays taken for ever.
- **No `finally`.** One stuck wheel, and nobody can use that gate again.

This holds inside one Node process. If several processes share the gates, the taking must happen in one step in the database.

## The whole solution

[[code-tabs]]
