## Idea

Kisi pour ka rate kaunsa hai? Ise ek khoj ki tarah bolo: **is animal ke** un saare rates me se jo **is din ya usse pehle** shuru hue, **sabse naya**. Yaani ek filter, ek sort aur limit 1: apni ek chhoti pipeline, jo har pour ke liye chale. `$lookup` theek yahi kar sakta hai.

## Ek-ek kadam

**1. Pours, sahi order me.** Din `2026-12-01` jaise text hain, isliye unhe compare aur sort karna waise hi chalta hai jaise dates ka. Session ke liye aksharon ko dekho: alphabet me "evening" "morning" se pehle aata hai. Isliye `{ $sort: { day: 1, session: -1 } }`.

**2. Pour ki values andar bhejo.** Lookup ke andar `$animal` aur `$from` ka matlab *rate* ki fields hai. *Pour* se jo chahiye use `let` me ek naam milta hai aur wo do dollar se padha jaata hai:

```js
let: { animal: "$animal", day: "$day" },
pipeline: [
  { $match: { $expr: { $and: [{ $eq: ["$animal", "$$animal"] }, { $lte: ["$from", "$$day"] }] } } },
  { $sort: { from: -1 } },
  { $limit: 1 },
],
```

`$expr` isliye chahiye ki seedha `$match` field ko ek tay value se compare karta hai aur `$$day` ko dekh nahi sakta.

2 December ke bhains ke doodh ke liye sirf 10 November wala rate filter se guzarta hai; 5 December wala abhi shuru nahi hua.

**3. Rate aur paisa.** `$first` rate ko list se nikaalta hai. Koi rate na ho to `$ifNull` `null` likhta hai, aur `null` ke saath `$multiply` khud hi `null` deta hai.

`rate` wala `$set` alag stage hona chahiye: ek stage me bani fields agle stage me hi padhi ja sakti hain.

## Aaj ka rate kyun nahi

Naya rate likhne se purane bill nahi badalne chahiye. Kai dukaanein ye khoj bachaane ke liye pour likhte samay hi rate usme copy kar deti hain. Dono sahi hain; copy padhne me tez hai, lookup se rate baad me sudhaara ja sakta hai.

## Aam galtiyan

- **Din ki shart nahi**: sabse naya rate, chahe wo agle mahine shuru ho.
- **`$lte` ki jagah `$lt`**: har bill sahi, sirf us din galat jis din rate shuru hota hai.
- **Animal bhool gaye**: tab tak sahi jab tak doosre animal ka naya rate nahi aata.
- **`$sort` ke bina `$limit`**: koi bhi laagu rate, sabse naya nahi.

## Poora solution

[[code-tabs]]
