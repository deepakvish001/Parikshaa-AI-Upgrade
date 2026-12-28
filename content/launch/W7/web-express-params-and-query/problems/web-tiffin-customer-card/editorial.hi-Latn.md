## Idea

Address text hota hai. `/customers/12` me `12` do akshar hain, aur Express unhe waise hi deta hai jaise wo aaye: `req.params.id` ki value `"12"` hai, number `12` kabhi nahi. List me `id` number hai. `===` text aur number ko kabhi barabar nahi maanta, isliye purane code ko koi nahi mila, aur `res.json(undefined)` ne khaali body ke saath `200` bhej diya.

## Ek-ek kadam

**1. Ek jaisi cheezon ko compare karo.** List ke number ko text bana do:

```js
customers.find((c) => String(c.id) === req.params.id)
```

Ab `"12abc"` bas ek aisa text hai jo kisi customer ka id nahi. Akshar ke liye alag rule ki zaroorat nahi.

**2. Koi na mile to bhi jawab do.** Tab `find` se `undefined` milta hai. `404` se ye baat batao, aur `return` likho, taaki neeche wali line doosra jawab na bheje.

## Aam galtiyan

- **`parseInt(req.params.id)`** shuru ke digits padhta hai aur baaki bhool jaata hai: `parseInt("12abc")` ka jawab `12` hai, aur galat address par Imran ka card dikh jaata hai.
- **`customers[id - 1]`** list ki jagah ko id samajh leta hai. Ek customer ke jaate hi ye toot jaata hai.
- **`200` ke andar error.** Poochhne wala program pehle status dekhta hai, aur maan leta hai ki sab theek hai.

## Poora solution

[[code-tabs]]

Yahan `Number(req.params.id)` bhi chalta hai. Uske apne kone hain: `Number("1e1")` ka jawab `10` hai. Agla problem inhi ko dekhta hai.
