## The idea

TypeScript reads the first value of a name and remembers its type. `let sum = ""` makes `sum` a `string`, for good. Nobody wrote the word, yet it counts. This saves a lot of writing, as long as the first value is of the right kind.

## Step by step

**1. Follow the error back.** `main.ts` says `Type 'string' is not assignable to type 'number'` beside `total(bags)`. So `total` gives a text. It returns `sum`, and `sum` began as `""`. The error stands where the text arrives. The cause stands where it began.

**2. Begin the sum with a number.** With a text, `+=` joins 12, 9 and 8 to `1298`. With `0` it adds:

```ts
let sum = 0;
```

**3. The same for the count.** `"0"` looks like a zero, but the quotes make it a text, so one heavy bag gave `01`. Take the quotes off.

**4. Begin yes or no with `false`.** Now an error appears in `weigh.ts` itself, at `full = "yes"`: `full` is a boolean from its first value on, and a text no longer fits. Give it `true`:

```ts
let full = false;
if (kilos >= 40) full = true;
```

The page had said "The cart is full" for every house, because the text `"no"` is not empty and so counts as true.

## Common mistakes

- **`return Number(sum)`.** The types are quiet, but the text was joined long before. You get the number 1298.
- **`return Boolean(full)`.** Both `"yes"` and `"no"` become `true`.
- **`let sum: any = ""`.** This switches the help off exactly where you need it.

## The whole solution

[[code-tabs]]
