## The idea

`[string, number]` is a list with fixed places: a text first, a number second, nothing after. It is called a tuple. It suits a function that gives two things at once. TypeScript never guesses a tuple from a plain `return`, so you have to write it.

## Step by step

**1. Read the error in `main.ts`.** `Argument of type 'string | number' is not assignable to parameter of type 'number'`. The page needs minutes there, and your function only promises "a text or a number, somewhere". So write the promise:

```ts
export function longest(flights: [string, number][]): [string, number] {
```

**2. Follow the new error.** Now it stands on your own `return`: `Type 'number' is not assignable to type 'string'`. The two items are in the wrong order. That is why the board called the flyer `75`.

```ts
return [flyer, minutes];
```

**3. Do the same for `split`.** With `[number, number]` written, the compiler says `Source has 1 element(s) but target requires 2`. The minutes left over were forgotten, and the page printed `undefined`.

```ts
return [Math.floor(minutes / 60), minutes % 60];
```

**4. The day without flights.** The loop never runs, so the function gives its first values. Let the flyer start as `"Nobody"`.

## Common mistakes

- **Trusting the type for the order of two numbers.** `[number, number]` cannot tell hours from minutes. Put them the right way round yourself, and look at the page.
- **`Math.round` for the hours.** 115 minutes would become 2 hours and 55 minutes. Whole hours are always rounded down.
- **`>=` in the comparison.** A later flight of the same length would then take the record away.
- **`as [string, number]`.** That is your word against the compiler's. Written after the function's brackets, the same type is checked.

## The whole solution

[[code-tabs]]
