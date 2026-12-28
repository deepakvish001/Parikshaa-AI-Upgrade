## Idea

Seedha tareeka ye hai: card dhoondho, phir use banao ya badlo. Par dekhne aur likhne ke beech ek gap hai. Do counter dono dekh sakte hain, dono ko kuch nahi milta, aur dono likh dete hain.

Isliye dekho hi mat. **Ek** update bhejo jo dono cases me kya karna hai ye bata de, aur database use ek hi kadam me kar de. `upsert: true` ke saath, jis update ke filter ko kuch na mile wo khud document bana deta hai, filter wale `_id` ke saath.

## Ek-ek kadam

**1. Aise orders jinhe purani value nahi chahiye.** `$inc` number jodta hai, `$min` tabhi likhta hai jab nayi value chhoti ho, `$max` tabhi jab badi ho. Jo field hai hi nahi, uske liye `$inc` 0 se shuru karta hai, aur `$min` aur `$max` seedha value likh dete hain. Isliye pehli sale ke liye alag case nahi chahiye.

**2. Sirf bante waqt.** `$setOnInsert` tab chalta hai jab update naya document banata hai, aur document pehle se ho to kuch nahi karta. Yahi `openedBy` hai.

```js
{
  $inc: { bills: 1, paise },
  $min: { smallest: paise },
  $max: { biggest: paise },
  $setOnInsert: { openedBy: by },
}
```

**3. Jawab.** `findOneAndUpdate` document badalta hai aur usi kadam me lauta bhi deta hai. Bina kuch kahe wo **pehle** wala roop deta hai, isliye `returnDocument: "after"` maango.

## Aam galtiyan

- **`findOne`, phir `insertOne` ya `updateOne`.** Ek counter wale har test me ye chalta hai. Do ek saath aayein to doosra insert fail hota hai, kyunki wo `_id` ab liya ja chuka hai.
- **JavaScript me jodkar `$set` se jod likhna.** Do sales wahi purana jod padhti hain, aur ek sale bina kisi error ke kho jaati hai.
- **Card ko `smallest: 0` se shuru karna.** Koi bill 0 se chhota nahi hota, isliye wo hamesha 0 hi rehta hai.
- **`$set: { openedBy: by }`.** Tab dukaan aakhri insaan ne kholi hui dikhti hai.

## Poora solution

[[code-tabs]]
