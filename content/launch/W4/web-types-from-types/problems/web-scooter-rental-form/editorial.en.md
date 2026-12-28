## The idea

The form's shape is written once, in `forms.ts`. The checkers and the problems have the same fields, so why write those again? A type can walk over the fields of another type and say what to put in place of each:

```ts
export type Checkers<F> = { [K in keyof F]: (value: F[K], all: F) => string | null };
export type Problems<F> = { [K in keyof F]?: string };
```

Read the first line aloud: for each key `K` of `F`, a function that takes `F[K]`, the type of that very field. So `name` gets a `string` and `age` gets a `number | null`. The `?` in the second line makes every field one that may be missing.

Add a field to `RentalForm` tomorrow, and TypeScript asks for its checker at once.

## Step by step

**1. Walk over the form.**

```ts
for (const key in form) {
  const problem = checkers[key](form[key], form);
```

`key` is a key of `F` here, so `checkers[key]` and `form[key]` belong together, and TypeScript knows it. The order is the form's own. That matters: the page puts the focus on the first problem it is given.

**2. Keep only real problems.** `null` means all is well, so the field gets no entry at all.

**3. Write the rental checkers.** With the type `Checkers<RentalForm>` on the object you need no types on the arguments. Even `pillion` must be there: `pillion: () => null` says "I thought of it, and nothing can go wrong".

**4. Look at the whole form for the helmets.** The second argument is there for this. One helmet is fine, until `all.pillion` is true.

## Common mistakes

- **`for (const key in checkers)`.** The types agree, and the first form looks right. In `return.ts` the checkers start from the bottom, so the focus lands on the last field.
- **Stopping at the first problem.** The rider mends one field, presses Book and meets the next error.
- **Checking `helmets` alone.** Two people leave with one helmet.
- **`any` for the value.** `value.toFixed(0)` on a bill number is then no longer refused.

## The whole solution

[[code-tabs]]
