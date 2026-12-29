**`filter.js` me `makeFilter(query)` likho**, jo dukaan ke web page par tick kiye boxes se filter banata hai. Ye `products.find` ke liye filter object deta hai. `server.js` taiyaar hai aur `GET /products?category=dal&category=rice&max=100` par ise call karta hai.

| Address me | Kya rakhta hai |
|---|---|
| `category=dal` | is category ke items; kai baar aaye to unme se **kisi bhi** ke |
| `brand=Tata` | `brand` ke liye bhi wahi |
| `max=100` | items jinka `price` zyada se zyada 100 hai; `max=0` sirf muft gifts rakhta hai |
| `inStock=yes` | items jinka `stock` 0 se zyada hai |
| `inStock=no` | khatam ho chuke items, `stock` 0 |

- Jo bhi poocha gaya, item ko us sab par khara utarna hai. Jo nahi poocha gaya, wo kisi ko nahi rokta; kuch bhi na poocha ho to poori dukaan aati hai, bina `brand` wala khula saamaan bhi.
- `query` me text hote hain: `{ max: "100" }`. Jo naam do baar aaye, usme list hoti hai: `{ category: ["dal", "rice"] }`.
- Sawaal ka matlab na bane to `null` return karo: aisa naam jo table me nahi, `max` jo khaali hai ya number nahi, `inStock` jo `yes` ya `no` nahi. Tab `server.js` `400` aur ek `error` se jawab deta hai.

Example: `GET /products?category=rice&inStock=no` ka jawab

```json
[{ "_id": "0805", "name": "Basmati rice 1 kg", "category": "rice", "brand": "Fortune", "price": 145, "stock": 0 }]
```
