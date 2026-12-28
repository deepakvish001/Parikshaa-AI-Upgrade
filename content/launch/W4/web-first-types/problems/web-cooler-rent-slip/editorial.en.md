## The idea

Some values are not always there. TypeScript wants you to say which ones, on the first line of the function. There are two marks for it. `off = 10` means "if nothing is given, take 10". `note?: string` means "this may be missing, and I will deal with it".

## Step by step

**1. Read the error.** `Expected 4 arguments, but got 2` stands in `main.ts` at `slip("Meera Joshi", 5)`. The call is fine. It is the function that asks for too much.

**2. Give the discount its usual value.** The type is left out, because `10` already says `number`:

```ts
export function slip(name: string, days: number, off = 10, note?: string): string {
```

The default steps in only when the value is missing or `undefined`. A `0` was given, so it stays `0`: no discount.

**3. Mark the note with `?`.** The errors in `main.ts` are gone, but the page still prints `(undefined)`. Inside the function `note` is now a text or `undefined`, and a template prints both without a warning.

**4. Ask before you print.**

```ts
return note ? `${text} (${note})` : text;
```

The parameters that may be missing stand last. That is why the short call `slip(name, days)` works at all.

## Common mistakes

- **`off || 10`.** For `||` a `0` counts as nothing, so Farida Khan pays ₹270, not ₹300. The types are quiet: both are numbers.
- **Only adding the `?`.** It allows the short call, but gives no value. The rent would then be `NaN`, and here the compiler does warn you: `'off' is possibly 'undefined'`.
- **`note: any`.** Then a number or a list would go in as a note as well.

## The whole solution

[[code-tabs]]
