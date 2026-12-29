**`slip.ts` me function `slip` ko aise badlo ki `off` aur `note` chhode ja sakein.** Cooler ke kiraye ki parchi me discount aur note aksar nahi hote, aur tab page `₹NaN (undefined)` chhaapta hai.

Bina nishaan har parameter zaroori hai (`main.ts` ka `Expected 4 arguments, but got 2`). Kam dene ke do tareeke:

```ts
function tea(cups: number, sugar = 2, spice?: string) {}
tea(3);  // sugar is 2, spice is undefined
```

`sugar = 2` default value hai (type: `number`). `?` kehta hai "ho sakta hai na ho": tab `spice` ek text hai ya `undefined`.

Parchi ke niyam:

- Kiraya ₹100 roz hai, usme se `off` per cent kam. Code ki ye line sahi hai.
- `off` nahi diya: 10 per cent.
- `off` agar `0` hai: koi discount nahi.
- `note` ho to brackets me aata hai. Note na ho to brackets bhi nahi.

Order wahi rakho: `name`, `days`, `off`, `note`. `slip.ts` me `any`, `as` ya `@ts-` comment mat lagao. `promise.ts` sirf `slip` ke types dekhti hai.

**Example.** `slip("Meera Joshi", 5)` deta hai `Meera Joshi, 5 days: ₹450`. 10 din, 25 aur ek note ke saath doosri parchi hai `Sana Qureshi, 10 days: ₹750 (Ground floor window)`.
