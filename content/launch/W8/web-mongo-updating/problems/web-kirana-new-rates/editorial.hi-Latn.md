## Idea

Seedha update, jaise `{ $set: { price: 172 } }`, wo value likhta hai jo **tum** laate ho. Yahan har card ko aisi value chahiye jo uske apne fields se bane. Iske liye update ko **steps ki list** ki tarah do, `[ ]` me. Ab `"$cost"` ka matlab hai "is card ke `cost` me jo hai", aur usse hisaab karne ke orders bhi hain.

```js
await products.updateMany(filter, [{ $set: { oldPrice: "$price", price: newPrice } }]);
```

## Ek-ek kadam

**1. Hisaab.** `$add`, `$multiply` aur `$divide` numbers ya fields ki list lete hain, `$ceil` upar round karta hai, `$min` sabse chhota leta hai. Ise andar se bahar padho: `cost * (100 + margin)`, 100 se bhaag, upar round, `mrp` se zyada nahi. Ye ek saadha object hai, isliye ise naam de sakte ho aur do baar use kar sakte ho.

**2. Purana aur naya saath me.** Ek step ke andar saare fields card ko waisa padhte hain jaisa wo **us step se pehle** tha. Isliye `oldPrice` ko purana daam milta hai, chahe `price` uske bagal me hi badal raha ho. Doosra step naya daam dekhega.

**3. Sirf wo cards jo badalte hain.** `$expr` se filter bhi hisaab kar sakta hai: `{ $expr: { $ne: ["$price", newPrice] } }`. Baaki cards milte hi nahi, isliye un par kuch nahi likha jaata, aur `modifiedCount` hi `changed` hai.

Is chapter ke purane cards ab ek hi baar me ho sakte hain: `[{ $set: { stock: { $multiply: ["$qty", 12] }, tidiedAt: "$$NOW" } }, { $unset: ["qty", "note"] }]`. `$$NOW` update ka apna time hai.

## Aam galtiyan

- **List nahi lagayi.** `{ $set: { oldPrice: "$price" } }` koi error nahi deta. Wo `$price` shabd ko text ki tarah save kar deta hai.
- **`oldPrice` doosre step me.** Usme naya daam aa jaata hai.
- **`1 + margin / 100` se multiply karna.** Computer me 1.1 exact nahi hota: 100 guna 1.1 zara sa 110 se upar aata hai, aur upar round karne par 111 ban jaata hai. Pehle poore numbers multiply karo, bhaag sabse aakhir me.
- **"Wahi daam" ka test nahi.** Card ka asli `oldPrice` kho jaata hai.

Har card ke liye ek `updateOne` wala loop bhi sahi hai, par wo har card ke liye database tak ek chakkar lagata hai.

## Poora solution

[[code-tabs]]
