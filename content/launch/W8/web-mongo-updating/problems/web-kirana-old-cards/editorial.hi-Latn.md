## Idea

`updateMany` ek hi call me har us document ko badalta hai jo filter ko mile. Isliye sabse zaroori line filter hai: wahi tay karta hai ki purana card kaunsa hai. Purane card me `qty` field hota hai, value chahe jo ho, aur ye hai `{ qty: { $exists: true } }`.

Isi filter se doosri baar chalana bhi safe hai. Card ek baar ho gaya to usme `qty` nahi bachta, isliye wo dobara nahi milta.

## Ek-ek kadam

**1. Darjan se pieces.** `$mul` number ko wahin par multiply karta hai jahan wo rakha hai: `{ $mul: { qty: 12 } }`.

**2. Naya roop.** Ek update me kai orders ho sakte hain, bas har ek alag fields ki baat kare:

```js
const result = await products.updateMany(oldCards, {
  $rename: { qty: "stock" },
  $unset: { note: "" },
  $currentDate: { tidiedAt: true },
});
```

`$rename` field ko naya naam deta hai, `$unset` field hata deta hai, aur `$currentDate` database ka apna time ek asli date ki tarah likhta hai.

**3. Do updates kyun?** `$mul` aur `$rename` dono `qty` ko chhute hain, aur MongoDB ek update me ise conflict maankar mana kar deta hai. Isliye pehle hisaab karo, jab tak cards `qty` se mil sakte hain, aur naam aakhir me badlo.

**4. Print karne wala number** doosre update ka `modifiedCount` hai.

Agar program theek dono ke beech me ruk jaaye, to agla run phir se multiply kar dega. Steps ki list wala update ye sab ek hi baar me kar sakta hai; wo is chapter ke end me milega.

## Aam galtiyan

- **Khaali filter, `{}`.** Jahan `qty` nahi hai wahan `$mul` use 0 ke saath bana deta hai, aur phir `$rename` use naye cards ke sahi `stock` ke upar likh deta hai.
- **Pehle naam badalna, phir `tidiedAt` jaise nishaan se multiply karna.** Agle run ko wahi nishaan phir milta hai aur wo dobara multiply karta hai.
- **`{ qty: { $gt: 0 } }`** 0 darjan wale cards ko bhool jaata hai.
- **`$set: { note: null }`.** Field abhi bhi wahin hai.

## Poora solution

[[code-tabs]]
