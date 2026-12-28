## The idea

Why does the starter die although it has a `try`? It starts all calls, then waits for the first one. While it waits for Tungi, Kalgaon fails, and at that moment **nobody is listening** to Kalgaon's promise. Node calls this an unhandled rejection and ends the program. A `try` around `await` hears only the promise being awaited right now. So every promise needs its listener from the moment it is made.

## Step by step

**1. Listen to all of them.** `Promise.allSettled` hears every promise at once, waits for the last one, and never rejects. It gives one record for each call, **in the order of the calls**: `{ status, value }` or `{ status, reason }`.

**2. The error behind the error.** `connect to 10.4.0.2` does not say which post was called. `no answer from Kalgaon` does not say why. Keep both:

```js
new Error(`no answer from ${names[i]}`, { cause: answer.reason })
```

Each layer of a program adds what it knows, and `cause` keeps what the layer below knew, with its code and stack. Node prints the whole chain.

**3. Several errors told together.** You can throw only one thing. `AggregateError` is an `Error` made for this: a list in `errors`, and one message for all.

## Common mistakes

- **`Promise.all`.** It rejects at the first failure, while other lines are still open. The engineer mends one line and learns of the next tomorrow.
- **`await ask(name)` in a loop.** Safe, but forty posts then wait for one another.
- **Pushing into the list inside `catch`.** The order is then the order of failing, and changes every day.
- **Only `error.message` as the cause.** The code and the stack are lost.

## The whole solution

[[code-tabs]]
