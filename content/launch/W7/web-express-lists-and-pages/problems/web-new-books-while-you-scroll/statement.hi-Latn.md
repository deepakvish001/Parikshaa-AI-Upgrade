**`feed.js` me `newestBooks` likho: ye `GET /books` ka jawab deta hai**, nayi kitabein tukdon me. Scroll ke waqt kitabein judti-bikti hain, to page numbers se kuch dobara aur kuch gayab hoti. Baaki read-only hai: `server.js` `process.env.PORT` par sunta hai, `shelf.js` me kitabein hain. `express` import kar sakte ho.

| Method | Address | Body | Status | Jawab |
|---|---|---|---|---|
| `GET` | `/books?limit=…&after=…` | nahi | `200` | `{items, next}` |
| wahi, `after` cursor nahi hai | | nahi | `400` | `{error}`, tumhara apna text |
| `POST` (diya hua) | `/books` | `{title, price, addedAt}` | `201` | wo kitab |
| `DELETE` (diya hua) | `/books/:id` | nahi | `204` | kuch nahi |

- `items`: poori kitabein, sabse baad ka `addedAt` pehle; barabar time par badi `id` pehle. Zyada se zyada `limit`, jo hamesha sahi hai; na bheja ho to `3`.
- `next`: ek cursor, tumhara apna banaya text. `after` me wapas bhejne par ye aage ki kitabein deta hai, doosre `limit` ke saath bhi. Isme sirf letters, digits, `-`, `_`, `.` aur `~` hain. Abhi aage kuch na ho to `next` `null` hai.
- **Beech me kuch bhi joda ya becha jaaye, `next` par chalte hue koi kitab do baar nahi dikhti, aur jo poore samay wahan thi wo chhootti nahi.** Jis nayi kitab ki jagah buyer ke peeche reh gayi, wo use nahi dikhti.
- Cursor tab bhi chalta hai jab uski dekhi aakhri kitab bik chuki ho, aur server ke restart ke baad bhi. Aage ka sab bik gaya ho to `items` `[]` hai.
- Cursor nahi, yaani `400`: khaali `after`, do baar bheja `after`, ya mann se banaya text jaise `abc` ya `12345`.

`GET /books?limit=2` ye deta hai, tumhare apne cursor ke saath:

```json
{
  "items": [
    { "id": 3, "title": "A Map of Old Nashik", "price": 130, "addedAt": "2026-10-18T09:20:00+05:30" },
    { "id": 7, "title": "Kite Season", "price": 25, "addedAt": "2026-10-18T07:45:00+05:30" }
  ],
  "next": "…"
}
```
