Clerk exam se ek mahina pehle students thode paise aur ek sawaal lekar stall par aate hain: itne me kya milega? **`server.js` me `GET /guides` poora karo.** `guides.js`, jisme guides hain, aap badal nahi sakte, aur `order.js` bhi nahi, jiska `inOrder(list, sort)` aapke liye sorting karta hai. Server `process.env.PORT` par sunta hai, aur aap `express` import kar sakte hain.

| Method | Address | Body | Status | Jawab |
|---|---|---|---|---|
| `GET` | `/guides?…` | nahi | `200` | `{items, page, limit, total, pages}` |

Ye sab bheje ja sakte hain, akele ya saath me, kisi bhi kram me:

| Naam | Kaun si guides |
|---|---|
| `subject` | is subject ki, theek waise likha jaise `guides.js` me |
| `minPrice` | jinka price itna ya zyada hai |
| `maxPrice` | jinka price itna ya kam hai; `0` par sirf free wali bachti hain |
| `inStock` | `true`: kam se kam ek copy bachi hai. `false`: sirf wo jo bik chuki hain |
| `sort` | `price` ya `-price`, mili hui **saari** guides par, sirf ek page par nahi |
| `page`, `limit` | na bheje hon to `1` aur `5` |

Guide ko **har** bheja gaya filter pass karna hai. Jo filter nahi bheja, wo kisi ko nahi rokta. `total` aur `pages` un guides ko ginte hain jo pass hui. Ek bhi na ho to bhi `200`, `items` `[]`, `total` `0` aur `pages` `0`. Aakhri ke baad ke page me bhi `items` `[]` hai.

Yahan bheji gayi har cheez sahi hai: har naam ek baar, prices 0 se poore numbers, `page` aur `limit` 1 se.

`GET /guides?subject=Maths&maxPrice=150&sort=-price&limit=2` ye deta hai:

```json
{
  "items": [
    { "id": 9, "title": "Geometry Made Plain", "subject": "Maths", "price": 150, "copies": 2 },
    { "id": 3, "title": "Fast Sums for Clerks", "subject": "Maths", "price": 120, "copies": 2 }
  ],
  "page": 1, "limit": 2, "total": 5, "pages": 3
}
```
