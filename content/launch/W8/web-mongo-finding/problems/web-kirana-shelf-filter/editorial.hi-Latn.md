## Idea

Filter ek aam object hai. Isliye ticks ke har mel ke liye alag filter likhne ki zaroorat nahi. `{}` se shuru karo, jo kisi ko nahi rokta, aur jo-jo poocha gaya uske liye ek-ek field jodte jaao. Filter ke saare fields ek saath sach hone chahiye, aur kai ticks ka matlab bhi yahi hai.

## Ek-ek kadam

**1. Jise nahi jaante use mana karo.** `query` ki koi bhi key un chaar naamon me nahi hai, to `null` return karo. Tab galat likhe `catgory=dal` ko saaf 400 milta hai, poori dukaan nahi.

**2. Poocha ya nahi poocha.** Sawaal kabhi ye nahi ki "value true hai kya?", balki "wo hai kya?":

```js
if (max !== undefined) filter.price = { $lte: Number(max) };
```

**3. Ek ya kai.** `[category].flat()` dono se list bana deta hai: `"dal"` ban jaata hai `["dal"]`, aur list waisi hi rehti hai. Phir `$in` dono ke liye chalta hai.

**4. Sach me number.** `Number("cheap")` `NaN` hai, isliye use mana karo. Khaali text ek jaal hai: `Number("")` 0 hota hai. Use pehle dekho.

**5. Yes aur no.** Dono hi ek maang hain. `no` `stock: 0` maangta hai; sirf jab `inStock` ho hi nahi, tab matlab hai "mujhe farak nahi padta".

## Aam galtiyan

- **`if (Number(max))`.** 0 ko false maana jaata hai, isliye `max=0` kisi ko nahi rokta aur poori dukaan aa jaati hai.
- **Hamesha `{ brand: query.brand }`.** Poocha na gaya ho to ye `undefined` hai. Driver use `null` bana kar bhejta hai, aur sirf bina brand wala khula saamaan milta hai.
- **`{ category: query.category }`.** Do ticks par ye poori list se tulna karta hai, aur kisi item ki category list nahi hoti.
- **Khud `query` ko `find` me de dena.** Tab koi bhi tumhare filters likh sakta hai, aur `max` to koi field bhi nahi hai.

## Poora solution

[[code-tabs]]
