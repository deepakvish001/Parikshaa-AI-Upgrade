**Change the function `slip` in `slip.ts` so that `off` and `note` may be left out.** It prints a slip for renting a desert cooler. Every booking has a name and a number of days; the discount and note are often missing, and then the page prints `₹NaN (undefined)`.

Without a mark, every parameter must be given. That is what `Expected 4 arguments, but got 2` in `main.ts` means. There are two ways to allow fewer:

```ts
function tea(cups: number, sugar = 2, spice?: string) {}
tea(3);  // sugar is 2, spice is undefined
```

`sugar = 2` is a default value, used when nothing is passed (it also sets the type: `number`). The `?` says "may be missing": `spice` is then a text or `undefined`.

Rules for a slip:

- Rent is ₹100 a day, less `off` per cent. This line of the code is right.
- No `off` given: 10 per cent.
- `off` is `0`: no discount at all.
- A `note` follows in brackets. Without a note there are no brackets.

Keep the order `name`, `days`, `off`, `note`. In `slip.ts`, do not use `any`, `as` or a `@ts-` comment. `promise.ts` only checks the types of `slip`.

**Example.** `slip("Meera Joshi", 5)` gives `Meera Joshi, 5 days: ₹450`. With 10 days, 25 and a note, the second slip reads `Sana Qureshi, 10 days: ₹750 (Ground floor window)`.
