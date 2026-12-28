## The idea

`any` and `unknown` both accept every value. The difference comes after that. With `any` you may do anything, and nobody checks. With `unknown` you may do nothing until you have asked. For data from outside, `unknown` is the honest type.

## Step by step

**1. Write `unknown` twice and read what comes.** `'entry' is of type 'unknown'` stands at `entry.length`, and `Type 'unknown' is not assignable to type 'number'` at `return entry`. Both lines trusted a value nobody had looked at. That is how the text `"1450"` met `+ 50` and became `145050`. On the first floor `null.length` even stopped the page.

**2. Ask with `typeof`.** It looks at the real value while the page runs, and TypeScript follows your question:

```ts
if (typeof entry === "number") return !Number.isNaN(entry);
```

**3. Take the text apart carefully.** Inside the next branch `entry` is a `string`, so `trim` is allowed. `Number("")` is `0`, so the empty text needs its own test:

```ts
if (typeof entry === "string") return entry.trim() !== "" && !Number.isNaN(Number(entry));
return false;
```

**4. Give a real number.** `Number` takes any value and always gives a number, with the spaces around it ignored:

```ts
return Number(entry);
```

## Common mistakes

- **Writing `entry: number`.** No error is left, and the page still shows `₹145050`. Types are gone when the page runs: they check your code and change no value.
- **`Number(entry)` for everything.** `Number(null)` is `0` and `Number(true)` is `1`, so both rooms would pay.
- **`parseFloat`.** It stops at the first letter and reads `800` out of "800 and a sack of rice".
- **`if (entry)`.** Room 5 pays no rent. Its `0` is a real entry.

## The whole solution

[[code-tabs]]
