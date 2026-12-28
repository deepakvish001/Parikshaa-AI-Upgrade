Saalon se Farida ka book stall ek hi file se chalta hai, `old-stall.js`. Wo kaam karti hai, aur use chhune ki himmat koi nahi karta. **Use `app.js`, `books.js` aur `holds.js` me baant do, aise ki kisi caller ko pata na chale.** Hold matlab kisi ke liye alag rakhi hui kitaab.

| File | Exports | Wo kya hai |
|---|---|---|
| `app.js` | `app` | poora stall. Wo kabhi listen nahi karta |
| `books.js` | `books` | `Router`, jisme `/books` ke neeche ka sab kuch hai |
| | `findBook(id)` | kitaab, ya `undefined` |
| `holds.js` | `holds` | `Router`, jisme `/holds` ke neeche ka sab kuch hai |
| | `holderOf(bookId)` | naam, ya `null` |

- **Har jawab waisa hi rehta hai**: status, body, type, aur headers `X-Stall` aur `X-Shelf`, hona bhi aur na hona bhi. Ajeeb jawabon par bhi yahi lagu hai: logon ke phone aur ek purana printer unke bharose hain. Sirf object ke fields ka kram badal sakta hai.
- Jaise `POST /books`, body `{"title": "Atlas", "price": 150}`, ka jawab `200` aur `{"added": 4}` hai, `X-Shelf: 4` ke saath, `201` nahi.
- `old-stall.js` padhne ke liye hai. Use phenk diya jaayega: har check uske bina chalta hai, isliye usse kuch import mat karo.
- Koi doosra program akela `books.js`, ya akela `holds.js`, ya dono import kar sakta hai, kisi bhi kram me aur `app.js` se pehle. JSON body wo khud parse karta hai, aur dono routers ko doosre addresses par laga sakta hai. Tab bhi dono unhi kitaabon aur holds ki baat karte hain.
- Aap apni files jod sakte hain.

`server.js` `process.env.PORT` par sunta hai aur `app` ko serve karta hai. Wo, `old-stall.js` aur `stall.json` (shuru ki kitaabein aur holds) diye hue hain aur read-only hain. Aap `express` import kar sakte hain.
