## The idea

The starter's `Status` was copied by hand, and the server moved on: a platform can now be `null`, and nobody told the copy. A type that is worked out from the function cannot fall behind.

```ts
export type Question = Parameters<typeof runningStatus>;
export type Status = Awaited<ReturnType<typeof runningStatus>>;
```

Read the second one from the inside. `typeof runningStatus` is the function's type, `ReturnType` is the promise it gives, and `Awaited` is what `await` takes out of that promise. `Parameters` gives the arguments as a list with a fixed length: first a text, then a day.

## Step by step

**1. Pass the types through.** `remember` must not know what is asked. It takes two types from the function it is given:

```ts
export function remember<A extends readonly unknown[], R>(ask: (...args: A) => Promise<R>): (...args: A) => Promise<R>
```

For `seatsLeft`, `A` is a text and a number, and `R` is `number`. For the notice, `A` is an empty list.

**2. Make one key for each question.** `JSON.stringify(args)` keeps the quotes and the commas, so train `421` with coach 12 and train `4211` with coach 2 stay apart.

**3. Keep the promise, not the answer.** This is the heart of it:

```ts
const answer = ask(...args);
answers.set(key, answer);
```

The promise is there at once, long before the answer. When the second board asks, it finds the promise and waits on the same one. A promise is never falsy either, so an answer of `0` needs no extra care.

**4. Forget a failure.** `answer.catch(() => answers.delete(key))` removes it. The caller still gets the failed promise and can say so.

## Common mistakes

- **Waiting first, keeping after.** Both boards look before the first answer is in, so the server is asked twice.
- **Keeping the failed promise.** The notice then fails for ever, though the line is free again.
- **`args.join("")`.** `421` and 12 become the same text as `4211` and 2. One coach gets the seats of another.
- **`any`.** Everything runs, but `askSeats("421", "12")` is no longer refused.

## The whole solution

[[code-tabs]]
