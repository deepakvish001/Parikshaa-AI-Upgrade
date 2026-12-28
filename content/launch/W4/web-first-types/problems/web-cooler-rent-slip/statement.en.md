Thandi Hawa rents out desert coolers. Every booking has a name and a number of days. The discount and the note are often missing, and then the page prints `₹NaN (undefined)`. **Change the function `slip` in `slip.ts` so that `off` and `note` may be left out.**

Without a mark, every parameter must be given. That is what `Expected 4 arguments, but got 2` in `main.ts` means. There are two ways to allow less:

```ts
function tea(cups: number, sugar = 2, spice?: string) {}
tea(3);  // sugar is 2, spice is undefined
```

`sugar = 2` brings its own usual value (and its type: `number`). The `?` says "may be missing": `spice` is then a text or `undefined`.

The rules for a slip:

- The rent is ₹100 a day, less `off` per cent. The line for it is right.
- No `off` given: 10 per cent, the offer of the week.
- `off` is `0`: no discount at all.
- With a `note`, it follows in brackets. Without one, there are no brackets.

Keep the order `name`, `days`, `off`, `note`. In `slip.ts`, do not use `any`, `as` or a `@ts-` comment. The file `promise.ts` only checks the types of `slip`.

**Example.** `slip("Meera Joshi", 5)` gives `Meera Joshi, 5 days: ₹450`. With 10 days, 25 and a note, the second slip reads `Sana Qureshi, 10 days: ₹750 (Ground floor window)`.
