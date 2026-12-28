"Wo C++ wali kitab hai kya?" Buyers din bhar stall par naam se poochte hain. **`server.js` me `GET /books` ki search likho.** Kitabein `books.js` me hain, use aap badal nahi sakte. Server `process.env.PORT` par sunta hai, aur aap `express` import kar sakte hain.

| Method | Address | Body | Status | Jawab |
|---|---|---|---|---|
| `GET` | `/books?q=…` | nahi | `200` | `{found, items}` |

`items` me har wo kitab hai jiske `title` me kahin ya `author` me kahin likha hua text `q` ho: poori kitab, `books.js` ke kram me, har ek sirf ek baar. `found` batata hai ki wo kitni hain.

- Bade aur chhote letters ek jaise hain: `PHYSICS` se `Physics in the Kitchen` milti hai.
- Likhe hue text ke aage aur peeche ke space nahi ginte. Beech ke space ginte hain.
- Har sign saada text hai: `C++`, `(`, `.` ya `?` se wahi kitabein milti hain jinme wahi sign likha ho. (Address me `C++` ko `C%2B%2B` bheja jaata hai; Express aapko `C++` deta hai.)
- Poora text dono me se kisi ek me ho. Aadha title me aur aadha author me ho to wo milna nahi hai.
- `q` nahi, khaali, ya sirf space: saari kitabein.
- Kuch na mile: tab bhi `200`, `{"found": 0, "items": []}` ke saath.

`q` zyada se zyada ek baar bheja jaata hai. `GET /books?q=meera` ye deta hai:

```json
{
  "found": 2,
  "items": [
    { "id": 2, "title": "Curries of the Konkan", "author": "Meera Naik", "price": 80 },
    { "id": 4, "title": "The Meera Street Mystery", "author": "Rohan D. Pinto", "price": 50 }
  ]
}
```
