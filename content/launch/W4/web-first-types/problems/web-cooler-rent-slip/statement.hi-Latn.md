Thandi Hawa cooler kiraye par deti hai. Har booking me naam aur din hote hain. Discount aur note aksar nahi hote, aur tab page `₹NaN (undefined)` chhaapta hai. **Function `slip` ko `slip.ts` me aise badlo ki `off` aur `note` chhode ja sakein.**

Bina nishaan ke har parameter dena zaroori hai. `Expected 4 arguments, but got 2` ka, jo `main.ts` me hai, yahi matlab hai. Kam dene ki ijaazat do tareeke se milti hai:

```ts
function tea(cups: number, sugar = 2, spice?: string) {}
tea(3);  // sugar is 2, spice is undefined
```

`sugar = 2` apni aam value khud laata hai (aur apna type bhi: `number`). `?` kehta hai "ho sakta hai na ho": tab `spice` ek text hai ya `undefined`.

Parchi ke niyam:

- Kiraya ₹100 roz hai, usme se `off` per cent kam. Uski line sahi hai.
- Koi `off` nahi diya: 10 per cent, is hafte ka offer.
- `off` agar `0` hai: koi discount nahi.
- `note` ho to wo brackets me aata hai. Na ho to brackets bhi nahi.

Order wahi rakho: `name`, `days`, `off`, `note`. `slip.ts` me `any`, `as` ya `@ts-` comment mat lagao. File `promise.ts` sirf types dekhti hai, function `slip` ke.

**Example.** `slip("Meera Joshi", 5)` deta hai `Meera Joshi, 5 days: ₹450`. 10 din, 25 aur ek note ke saath doosri parchi hai `Sana Qureshi, 10 days: ₹750 (Ground floor window)`.
