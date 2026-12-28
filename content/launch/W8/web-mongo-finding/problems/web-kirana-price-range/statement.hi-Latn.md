Sharma Kirana Store par ek customer poochta hai, "60 rupaye se kam me kya milega?" Ab tak tumne wo documents dhoondhe jinme field kisi value ke **barabar** hai. Filter tulna bhi kar sakta hai: value ki jagah ek object aata hai jisme ek **operator** hota hai. Jaise `{ stock: { $gt: 5 } }` wo items dhoondhta hai jinka stock 5 se zyada hai.

| Operator | Matlab |
|---|---|
| `$gt` / `$gte` | se zyada / kam se kam |
| `$lt` / `$lte` | se kam / zyada se zyada |

Aise ek object me do operators bhi ho sakte hain; tab dono baatein sach honi chahiye.

**`prices.js` ke teeno functions likho.** `server.js` taiyaar hai aur inhe call karta hai. `price` ek number hai, rupaye me.

| Address | Function | Kya dhoondhta hai |
|---|---|---|
| `GET /category/dal` | `inCategory` | items jinki `category` `dal` hai |
| `GET /between?from=50&to=100` | `between` | daam 50 se 100 tak, 50 aur 100 dono shaamil |
| `GET /under/60` | `under` | daam 60 se kam; theek 60 wala item isme nahi aata |

Har function poore documents ki list return karta hai, order koi bhi ho. Kuch na mile to list khaali hoti hai: `[]`.

Address se jo aata hai wo text hota hai, bilkul command ke words ki tarah: `under` ko `"60"` milta hai, `60` nahi.

Example: `GET /category/dairy` ka jawab

```json
[{ "_id": "0107", "name": "Amul butter 100 g", "category": "dairy", "price": 62 }]
```
