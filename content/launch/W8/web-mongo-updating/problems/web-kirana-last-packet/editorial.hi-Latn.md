## Idea

"Kaafi hai kya?" aur "le lo" **ek** hi kadam hona chahiye. Agar pehle card padhoge aur baad me likhoge, to das counter sab 3 padh sakte hain, sabko wo kaafi lagega, aur sab bech denge.

Isliye sawaal ko filter me daalo. Tab update ko card tabhi milta hai jab usme ab bhi kaafi packets hon, aur MongoDB ek document ko ek time par ek hi update ko badalne deta hai: doosre buyer ka test us number par hota hai jo pehla chhod kar gaya.

## Ek-ek kadam

**1. Condition filter me.** `$inc` ko negative number do to wo ghataata hai.

```js
const product = await products.findOneAndUpdate(
  { _id: id, stock: { $gte: n } },
  { $inc: { stock: -n } },
  { returnDocument: "after" },
);
```

**2. Pehle wala ya baad wala?** `findOneAndUpdate` document ka badalne se **pehle** wala roop lautata hai, jab tak tum `returnDocument: "after"` na maango. `sell` ko jaanna hai ki kya bacha, isliye wo maangta hai. `recount` ko purana number chahiye, isliye uske liye default hi sahi hai.

**3. `null` ka matlab kya?** Filter me ab do hisse hain, isliye `null` ki do wajah ho sakti hain: aisa code hai hi nahi, ya packets kam hain. Sirf code se ek `findOne` dono me fark bata deta hai. Wo faisle ke baad aata hai aur kuch badalta nahi, isliye usse koi nuksaan nahi.

## Aam galtiyan

- **`findOne`, `if`, phir `$inc`.** Ek buyer wala har test pass hota hai. Das ek saath aayein to dukaan wo packets bhi bech deti hai jo hain hi nahi.
- **Pehle ghatana, baad me dekhna.** Ek pal ke liye stock zero se neeche hota hai, aur uski wajah se koi doosra buyer khaali haath laut sakta hai.
- **Update se `null` aate hi 404.** Packet ka card hai, bas maal khatam hai.
- **`$gte` ki jagah `$gt`.** Aakhri packet hamesha shelf par hi pada rehta hai.

## Poora solution

[[code-tabs]]
