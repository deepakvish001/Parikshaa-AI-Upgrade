## The idea

Errors come in two kinds. An **expected failure** belongs to the work: a locked gate, a wrong password. The program knows what to say and goes on. A **bug** is something nobody planned: a gate without its panels, a file that cannot be written. The program does not know what state it is in, so the honest thing is to stop loudly.

One `catch` receives both. A class of your own lets it tell them apart.

## Step by step

**1. The class.** `super(message)` lets `Error` do its part, the message and the stack. Then add the `name`, which is what a log prints, and the `code`, which is what programs compare. The message can be reworded later without breaking anyone.

**2. Refuse before you act.** `giveOrder` looks at the gate, the lock and the opening, and calls `turnGate` only at the end. A refused order has then changed nothing.

**3. Decide in the loop.** The `try` stands inside the `for`, so a refusal ends one order and not the day:

```js
if (!(error instanceof GateError)) throw error;
```

Here `throw error` passes on the very same error, with its own name and stack.

## Common mistakes

- **Catching everything.** `refused undefined: Cannot read properties of undefined` looks like a refusal, and the bug may live for months.
- **Asking `if (error.code)`.** File errors have a code too, such as `ENOENT`. Ask for the class.
- **Forgetting `this.name`.** The log then says only `Error`.
- **Comparing messages.** One changed word, and the `catch` no longer knows its own error.

## The whole solution

[[code-tabs]]
