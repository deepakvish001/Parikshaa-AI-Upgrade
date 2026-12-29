**`brands.js` ke teen functions likho** jo dukaan ka saamaan brand se dhoondhte hain. Packets me `brand` field hai. Khula saamaan, jaise bori se cheeni, me `brand` field **hoti hi nahi**.

| Filter | Kya poochta hai |
|---|---|
| `{ category: { $in: ["dal", "rice"] } }` | kya ye inme se ek hai? |
| `{ category: { $nin: ["dal", "rice"] } }` | kya ye inme se koi nahi hai? |
| `{ category: { $ne: "dal" } }` | kya ye iske alawa kuch hai? |
| `{ category: { $exists: true } }` | kya document me ye field hai? |

`server.js` taiyaar hai. Wo `names` ko list bana kar deta hai, aur inhe call karta hai:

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
