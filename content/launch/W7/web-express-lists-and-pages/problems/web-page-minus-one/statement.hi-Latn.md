Daam compare karne wali ek app hamare stall ki list padhti hai, aur ek baar usne page -1 maang liya. Hamare server ne page 1 ki do kitabein de di, jaise sab theek ho. **`server.js` me `GET /books` ko aisa banao ki jo baat matlab ki nahi, use mana kare.** `books.js` `countBooks()` aur `sliceBooks(from, count)` deta hai; use aap badal nahi sakte. Server `process.env.PORT` par sunta hai, aur aap `express` import kar sakte hain.

| Method | Address | Body | Status | Jawab |
|---|---|---|---|---|
| `GET` | `/books?page=…&limit=…` | nahi | `200` | `{items, page, limit, total}` |
| wahi, galat number | | nahi | `400` | `{errors}` |

- `page`: 1 ya usse bada. Na bheja ho to `1`. Aakhri ke baad ka page sahi hai: `200` aur `items` `[]`.
- `limit`: 1 se 50. Na bheja ho to `10`. Yahan `51` **mana** hota hai, neeche nahi laaya jaata.
- Dono sirf 0 se 9 ke digits se likhe jaate hain, aur kuch nahi. Isliye `-1`, `0`, `2.5`, `abc`, `1e2`, `0x10`, `3rd` aur number se pehle space, sab galat hain.
- Bheja par khaali (`page=`) bhi galat hai: ye na bhejne jaisa nahi hai.
- Ek hi naam do baar (`page=2&page=3`) galat hai, chahe value barabar ho.

`errors` me **har** galat naam ke liye ek field hai, aur sahi naam ke liye koi nahi. Uski value aapke apne words ka text hai.

`GET /books?page=abc&limit=0` par `400` aata hai, aur misaal ke liye:

```json
{ "errors": { "page": "Use the digits 0 to 9 only", "limit": "The smallest is 1" } }
```
