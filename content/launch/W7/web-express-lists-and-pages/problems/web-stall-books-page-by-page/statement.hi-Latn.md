Purani kitabon ka ek stall apni list net par daal raha hai. Phone par poori list bahut lambi hai, isliye buyer ko wo tukdon me milti hai. **`server.js` me `GET /books` poora karo.** Kitabein `books.js` me hain, use aap badal nahi sakte. Server `process.env.PORT` par sunta hai, aur aap `express` import kar sakte hain.

| Method | Address | Body | Status | Jawab |
|---|---|---|---|---|
| `GET` | `/books?page=…&limit=…` | nahi | `200` | `{items, page, limit, total, pages}` |

- `items`: is page ki kitabein, `books.js` ke kram me.
- `page`: jo page maanga gaya. Na bheja ho to `1`.
- `limit`: ek page par kitni kitabein. Na bheja ho to `5`. Zyada se zyada `20`; usse bada ho to `20` kar do, aur jawab me bhi `20` ho.
- `total`: stall par kul kitni kitabein hain.
- `pages`: is `limit` se kitne page bante hain. Aakhri page thoda khaali ho sakta hai.

Aakhri ke baad ka page error nahi hai: `200`, wahi page jo maanga gaya, aur `items` `[]`. Bina kitab ke stall me `total` `0` aur `pages` `0` hai.

Yahan bheja gaya har `page` aur `limit` poora number hai, 1 ya usse bada.

12 kitabon ke liye `GET /books?page=3&limit=5` ye deta hai:

```json
{
  "items": [
    { "id": 11, "title": "The Night Bus to Satara", "price": 40 },
    { "id": 12, "title": "English Letters for Office", "price": 25 }
  ],
  "page": 3, "limit": 5, "total": 12, "pages": 3
}
```
