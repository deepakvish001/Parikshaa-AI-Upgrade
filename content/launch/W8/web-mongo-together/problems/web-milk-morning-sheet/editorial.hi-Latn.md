## Idea

Kharab line par request ek baar aati hai, do baar aati hai, ya ek hi pal me do baar. Ise hum rok nahi sakte, isliye **doosri baar se nuksaan nahi hona chahiye**. Slip ka number hi `_id` hai, aur MongoDB ek `_id` ke do documents kabhi nahi rakhta. Isliye humein dekhna hi nahi ki slip hai ya nahi. Hum sab insert karte hain aur sunte hain ki database kya kehta hai.

## Ek-ek kadam

**1. Kharab lines alag karo**, JavaScript me: `refused` jawab ke liye, `good` database ke liye. Kuch na bache to turant jawab do, kyunki driver khaali `bulkWrite` ko error ke saath mana kar deta hai.

**2. Saare writes ek call me.** `bulkWrite` writes ki list leta hai aur unhe saath bhejta hai:

```js
await pours.bulkWrite(writes, { ordered: false });
```

- **Ordered** default hai: writes ek ke baad ek hote hain, aur pehla error kaam khatam kar deta hai. Ek jaani hui slip ke baad ki saari lines reh jaati.
- **`ordered: false`**: har write ki koshish hoti hai, aur errors ikatthe hote hain.

**3. Error ko padho.** Ek bhi slip pehle se thi to `bulkWrite` ek `MongoBulkWriteError` throw karta hai. Ye koi aafat nahi: `err.insertedCount` batata hai kitne andar gaye, aur `err.writeErrors` me har us write ki ek entry hai jo nahi gaya. Code `11000` ka matlab hai "ye `_id` pehle se hai". Baaki har code asli gadbad hai aur aage throw hota hai.

**4. Gino.** Jo andar nahi gaya wo pehle se tha: `good.length - added`. Do ek jaisi sheets saath aayein to har slip theek ek ke liye andar jaati hai. Isliye dono `added` milkar poori ginti bante hain.

## Ek aur sahi tareeka

Har line ke liye ek upsert, phir se ek hi `bulkWrite` me:

```js
{ updateOne: { filter: { _id: slip }, update: { $setOnInsert: { centre, member, litres } }, upsert: true } }
```

`$setOnInsert` tabhi likhta hai jab document naya ho. Tab `upsertedCount` hi `added` hai aur `matchedCount` hi `already`, aur jaani hui slip se koi error nahi aata.

## Aam galtiyan

- **Pehle dekho, phir jo nahi hai use insert karo.** Ek saath aayi do sheets, dono ko kuch nahi milta, aur ek error par khatam hoti hai.
- **Upsert me `$set`.** Doosri sheet pehli ke upar likh deti hai.
- **Har line ki alag call.** 20 ms ke hisaab se 500 lines 10 second hain.
- **Har error ko "pehle se hai" maan lena**: phir bhari hui disk bhi achhi subah lagti hai.

## Poora solution

[[code-tabs]]
