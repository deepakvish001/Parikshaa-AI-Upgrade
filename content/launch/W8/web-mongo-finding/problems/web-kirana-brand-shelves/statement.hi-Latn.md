Sharma aunty apni shelves brand ke hisaab se laga rahi hain. Packets me ek field `brand` hota hai. Khule saamaan me, jaise bori wali cheeni, **`brand` field hota hi nahi**.

Aaj naya kya hai: filter ek poori list ke baare me pooch sakta hai, ya khud field ke baare me.

| Filter | Kya poochta hai |
|---|---|
| `{ category: { $in: ["dal", "rice"] } }` | kya ye inme se ek hai? |
| `{ category: { $nin: ["dal", "rice"] } }` | kya ye inme se koi nahi hai? |
| `{ category: { $ne: "dal" } }` | kya ye iske alawa kuch hai? |
| `{ category: { $exists: true } }` | kya document me ye field hai? |

**`brands.js` ke teeno functions likho.** `server.js` taiyaar hai. Wo `names` ko list bana kar deta hai, aur inhe call karta hai:

| Address | Function | Kya dhoondhta hai |
|---|---|---|
| `GET /brands?names=Tata,Amul` | `ofBrands` | inme se kisi bhi brand ke items |
| `GET /except?names=Tata,Amul` | `exceptBrands` | dukaan ka baaki sab kuch, **khula saamaan bhi** |
| `GET /others/Tata` | `otherPackets` | kisi aur brand ke packets, **khula saamaan nahi** |

Har function poore documents ki list return karta hai, order koi bhi ho, ya `[]`.

`names` khaali bhi ho sakta hai. Tab `ofBrands` ko khaali list milti hai aur use kuch nahi milta, aur `exceptBrands` ko poori dukaan milti hai.

Example: dukaan me Tata salt, Amul butter aur khuli cheeni hai. `/except?names=Tata` butter aur cheeni deta hai. `/others/Tata` deta hai

```json
[{ "_id": "0302", "name": "Amul butter 100 g", "brand": "Amul" }]
```
