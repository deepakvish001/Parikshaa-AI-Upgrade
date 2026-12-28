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

For `seatsLeft`, `A` is a text and a number, and `R` is `number`. For the lost desk, `A` is two texts.

**2. Make one key for each question.** `JSON.stringify(args)` puts each text in quotes, so a comma inside a text and a comma between two texts look different.

**3. Keep the promise, not the answer.** This is the heart of it:

```ts
const answer = ask(...args);
answers.set(key, answer);
```

The promise is there at once, long before the answer. When the second board asks, it finds the promise and waits on the same one. A promise is never falsy either, so an answer of `0` needs no extra care.

**4. Forget a failure.** `answer.catch(() => answers.delete(key))` removes it. The caller still gets the failed promise and can say so.

## Common mistakes

- **Waiting first, keeping after.** Both boards look before the first answer is in, so the server is asked twice.
- **Keeping the failed promise.** The lost desk then fails for ever, though the line is free again.
- **`args.join(",")`.** `umbrella,black` and `hall` become the same text as `umbrella` and `black,hall`. With `args.join("")` even `421` and 12 become `4211` and 2: one coach gets the seats of another.
- **`any`.** Everything runs, but `askSeats("421", "12")` is no longer refused.

## The whole solution

[[code-tabs]]
