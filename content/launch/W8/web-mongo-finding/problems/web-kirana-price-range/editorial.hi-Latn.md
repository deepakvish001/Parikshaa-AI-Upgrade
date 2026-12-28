## Idea

Filter batata hai ki tumhe kaunse documents chahiye. `{ category: "dal" }` kehta hai "ye field is value ke barabar ho". Jab barabar se kaam na chale, to value ki jagah operators ka object aata hai: `{ price: { $lt: 60 } }`. Tulna database khud karta hai, aur sirf sahi documents tumhare program tak aate hain.

## Ek-ek kadam

**1. Barabar.** `find({ category })` asal me `find({ category: category })` ka chhota roop hai. `find` ek cursor deta hai, aur `toArray()` uski list banata hai.

**2. Text se number.** Address `"60"` deta hai. MongoDB number ki tulna sirf numbers se karta hai, isliye text `"60"` wale filter ko ek bhi daam nahi milta, aur koi error bhi nahi aata. `Number(limit)` lagao.

**3. Ek field par do limit.** Dono operators **ek hi** object me jaate hain:

```js
products.find({ price: { $gte: Number(from), $lte: Number(to) } });
```

**4. Kaunsa kinaara shaamil hai.** "50 se 100 tak, dono shaamil" ke liye wo dono operators chahiye jinke end me `e` hai, yaani equal. "60 se kam" ke liye uske bina wala.

## Aam galtiyan

- **`price` do baar likhna**, `{ price: { $gte: 50 }, price: { $lte: 100 } }`. JavaScript object me ek key ek hi baar reh sakti hai. Doosri jeet jaati hai, aur neeche wali limit chupchaap gayab ho jaati hai.
- **`Number` bhoolna.** Jawab `[]` aata hai, jaise dukaan me kuch ho hi nahi.
- **`$lt` aur `$lte` me gadbad.** Ye tabhi dikhta hai jab kisi item ka daam theek limit jitna ho, isliye wo daam hamesha try karo.
- **Sab kuch padh kar JavaScript me `filter` lagana.** Das items me chal jaata hai. Chaalis hazaar hon to pehle sab ke sab aayenge.

## Poora solution

[[code-tabs]]
