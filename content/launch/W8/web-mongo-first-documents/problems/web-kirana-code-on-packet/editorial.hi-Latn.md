## Idea

Har document ka ek `_id` hota hai, aur MongoDB us par nazar rakhta hai: ek collection me har value ek hi baar aati hai. Agar tumhari cheezon ka pehle se ek unique naam hai, jaise packet ka code, to use hi `_id` banao. Nazar rakhne ka kaam muft me ho jaata hai, aur card seedha code se milta hai.

## Ek-ek kadam

**1. Code ko text rehne do.** Command ka word pehle se text hai, isliye uske saath kuch mat karo. `Number("0081")` `81` hai, aur packet ke zeros hamesha ke liye gaye.

**2. Ek ko dhoondho.** Kuch fit na ho to `findOne` throw nahi karta. Wo `null` deta hai, aur poochna tumhare code ko padta hai:

```js
const product = await products.findOne({ _id: code });
if (product) {
  // print the card
} else {
  // say that there is none
}
```

**3. Jodo, aur mana karna database par chhodo.** Card ko `_id: code` ke saath insert karo. Code liya hua ho to insert throw karta hai aur purana card chhua bhi nahi jaata. Error pakdo, `error.code` dekho, aur jo `11000` nahi hai use dobara throw karo: toota hua connection liya hua code nahi hai.

**4. Bahar walon ko bhi batao.** Log message padhte hain, doosre programs exit code padhte hain. "Nahi mila" ke saath exit code 0 ho to script ko lagta hai sab theek hai.

## Aam galtiyan

- **Bina pooche `product.name` padhna.** `null` par program chhote se sentence ki jagah lambe error ke saath gir jaata hai.
- **Code ko `code` naam ke field me rakhna.** Tab MongoDB apna `_id` banata hai, aur ek code wale do cards ko koi nahi rokta.
- **Pehle `findOne` se poochna, phir insert.** Jab tak ek hi insaan type kar raha hai, chalta hai. Do counters hon to dono ko "khaali" sunne ko mil sakta hai, aur doosra insert phir bhi throw karta hai.

## Poora solution

[[code-tabs]]
