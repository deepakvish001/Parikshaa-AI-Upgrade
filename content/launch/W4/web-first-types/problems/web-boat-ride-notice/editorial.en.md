## The idea

A type is a promise about a value, written after a colon. `ridePrice: number` promises a number. The value beside it was `"40"`, with quotes, and that is a text. JavaScript says nothing about this. TypeScript compares the promise with the value and marks the line.

## Step by step

**1. Read the error.** The first one stands at the line of `ridePrice`: `Type 'string' is not assignable to type 'number'`. Read it in two halves. What is there: a `string`. What was expected: a `number`. "Not assignable" just means "cannot be put here".

**2. See the same mistake on the page.** With two texts, `+` does not add. It joins:

```ts
"40" + "15"; // "4015"
40 + 15;     // 55
```

So take the quotes off both prices.

**3. Turn "no" into a real no.** `ridesOn` is a `boolean`, so only `true` and `false` fit. There are no rides, so it is `false`:

```ts
export const ridesOn: boolean = false;
```

The page had said `Rides are on` because the page asks "is this true?", and in JavaScript every text that is not empty counts as true. Even the text `"no"`.

## Common mistakes

- **Changing the word to fit the value.** With `ridePrice: string` that line is quiet, but `main.ts` now has errors, because it wants to calculate. The word was right, the value was wrong.
- **`Boolean("no")`.** It is a `boolean`, so the types agree. But its value is `true`. A type says what kind of value it is, not whether it is the right one.
- **Repairing one price only.** `40 + "15"` still gives `4015`. One text is enough to make `+` join.

## The whole solution

[[code-tabs]]
