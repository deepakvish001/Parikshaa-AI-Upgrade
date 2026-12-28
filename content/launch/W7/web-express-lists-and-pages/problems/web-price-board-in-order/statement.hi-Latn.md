Ek stall apna price board net par dikhata hai, aur buyers use apne kram me chahte hain. **`server.js` me `GET /books` ka `sort` likho.** Kitabein `books.js` me hain, use aap badal nahi sakte. Server `process.env.PORT` par sunta hai, aur aap `express` import kar sakte hain.

| Method | Address | Body | Status | Jawab |
|---|---|---|---|---|
| `GET` | `/books?sort=…` | nahi | `200` | `{items}` |
| wahi, `sort` jo allowed nahi | | nahi | `400` | `{error, allowed}` |

- `sort` `price`, `title` ya `year` hai: sabse chhota pehle. Aage ek minus ho, jaise `-price`: sabse bada pehle.
- Titles alphabet ke hisaab se chalte hain, aur bade aur chhote letters ek jaise hain: `Night School` aur `night school` barabar hain.
- **Barabar value wali kitabein `id` se lagti hain, sabse chhoti pehle, `price` me bhi aur `-price` me bhi.**
- `sort` nahi: `books.js` ka kram. Agle buyer ke liye bhi yahi rehta hai, chahe doosron ne pehle kuch bhi sort kiya ho.
- `sort` me aur kuch bhi ho to `400`: kitab ka koi aur field, anjaan shabd, khaali `sort`, ek me do naam, ya `sort` do baar bheja gaya. `error` aapka apna text hai, aur `allowed` me `"price"`, `"title"` aur `"year"` hain, kisi bhi kram me.

`card` diya hua hai: wo `cost` ko chhod deta hai, yaani jo stall ne khud diya. Buyers ko ye pata nahi chalna chahiye, kram se bhi nahi.

`GET /books?sort=price` aise shuru hota hai, kyunki dono 40 ki hain:

```json
{ "items": [
  { "id": 2, "title": "Monsoon Kitchen", "price": 40, "year": 2014 },
  { "id": 6, "title": "atlas of small towns", "price": 40, "year": 2012 }
] }
```
