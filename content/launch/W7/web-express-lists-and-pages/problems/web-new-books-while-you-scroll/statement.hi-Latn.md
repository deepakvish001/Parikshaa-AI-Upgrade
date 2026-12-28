Sunday subah stalls har minute kitabein jodte aur bechte hain, aur buyers sabse nayi kitabein scroll karte hain. Page numbers ke saath unhe kuch kitabein do baar dikhin aur kuch kabhi nahi. **`feed.js` me `newestBooks` likho: wahi `GET /books` ka jawab deta hai.** Baaki diya hua hai aur badla nahi ja sakta: `server.js` `process.env.PORT` par sunta hai aur usme stalls ke routes hain, `shelf.js` me kitabein hain. Aap `express` import kar sakte hain.

| Method | Address | Body | Status | Jawab |
|---|---|---|---|---|
| `GET` | `/books?limit=…&after=…` | nahi | `200` | `{items, next}` |
| wahi, `after` cursor nahi hai | | nahi | `400` | `{error}`, aapka apna text |
| `POST` (diya hua) | `/books` | `{title, price, addedAt}` | `201` | wo kitab |
| `DELETE` (diya hua) | `/books/:id` | nahi | `204` | kuch nahi |

- `items`: poori kitabein, sabse baad ka `addedAt` pehle; barabar time par badi `id` pehle. Zyada se zyada `limit`, jo hamesha sahi hai; na bheja ho to `3`.
- `next`: ek cursor, aapka apna banaya text. `after` me wapas bhejne par ye aage ki kitabein deta hai, doosre `limit` ke saath bhi. Isme sirf letters, digits, `-`, `_`, `.` aur `~` hain. Abhi aage kuch na ho to `next` `null` hai.
- **Beech me kuch bhi joda ya becha jaaye, `next` par chalte hue koi kitab do baar nahi dikhti, aur jo poore samay wahan thi wo chhootti nahi.** Jis nayi kitab ki jagah buyer ke peeche reh gayi, wo use nahi dikhti.
- Cursor tab bhi chalta hai jab uski dekhi aakhri kitab bik chuki ho, aur server ke restart ke baad bhi. Aage ka sab bik gaya ho to `items` `[]` hai.
- Cursor nahi, yaani `400`: khaali `after`, do baar bheja `after`, ya mann se banaya text jaise `abc` ya `12345`.

`GET /books?limit=2` ye deta hai, aapke apne cursor ke saath:

```json
{
  "items": [
    { "id": 3, "title": "A Map of Old Nashik", "price": 130, "addedAt": "2026-10-18T09:20:00+05:30" },
    { "id": 7, "title": "Kite Season", "price": 25, "addedAt": "2026-10-18T07:45:00+05:30" }
  ],
  "next": "…"
}
```
