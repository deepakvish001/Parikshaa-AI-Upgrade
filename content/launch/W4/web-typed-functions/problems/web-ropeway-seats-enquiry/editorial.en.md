## The idea

`seatsLeft` cannot hand over a number, because the number is not here yet. It hands over a promise, and the type says what the promise holds: `Promise<number | null>`. Between the angle brackets stands what you get **after** the wait.

```ts
const asked = seatsLeft("sat-1");       // Promise<number | null>
const left = await seatsLeft("sat-1");  // number | null
```

One error in `enquiry.ts` said that a promise and `1` can never be equal. That was no fuss about types: it was the same bug that printed `[object Promise]` on the board.

## Step by step

**1. Wait, and say so in the type.** `await` works inside an `async` function, and such a function always gives a promise. So `string` becomes `Promise<string>`, though the code still says `return "Full"`.

**2. Take `null` out first.**

```ts
if (left === null) return "Not running";
if (left === 0) return "Full";
```

After the first line `left` is a plain `number`. Zero is an answer: the station looked, and the trip is full. `null` is another thing: there is no such trip today.

**3. Send every question, then wait once.**

```ts
const answers = await Promise.all(tripIds.map((id) => seatsLeft(id)));
```

`map` starts all the questions and gives a list of promises. `Promise.all` turns it into one promise that holds a list, `(number | null)[]`, in the same order. An empty list is ready at once.

**4. Add up.** `left ?? 0` counts a trip that is not running as 0. The sum starts at 0, so an empty list works too.

## Common mistakes

- **`if (!left)`.** `0` and `null` are both falsy, so a full trip is shown as `Not running`. The types cannot see this one.
- **No test for `null`.** A text in backticks takes anything, so the board says `null seats left` and there is no type error.
- **`await` inside the loop.** The sum is right, but the second question leaves only after the first answer. Five trips take five waits.
- **`Promise<any>`.** The red lines go away, and with them every check on what comes out.

## The whole solution

[[code-tabs]]
