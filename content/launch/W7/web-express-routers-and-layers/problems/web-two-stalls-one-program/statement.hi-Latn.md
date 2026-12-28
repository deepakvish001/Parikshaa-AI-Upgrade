Ravi ke book stall ka ek chhota program hai. Ab Meena uske bagal me stall khol rahi hai, aur ek hi server dono ko chalata hai. `stall.js` abhi bhi samajhta hai ki duniya me ek hi stall hai. **`stall.js` me `makeStall` ko badlo**, taaki har call apna ek naya stall banaye.

`makeStall({ name, books, today, tell })` ek Express app return karta hai jisme neeche ke routes hain:

| Kya diya jaata hai | Wo kya hai |
|---|---|
| `name` | stall ka naam |
| `books` | shuru ki list, khaali bhi ho sakti hai: `{"id": 1, "title": "Wings of Fire", "price": 120}` |
| `today` | function jo abhi ka din deta hai: `"2026-03-08"` |
| `tell` | function jo text ki ek line leta hai |

| Request | Jawab |
|---|---|
| `GET /` | `{"stall": "Ravi Book Corner", "sold": 0}` |
| `GET /books` | jo kitaabein abhi biki nahi |
| `POST /books`, body `{"title": "Atlas", "price": 150}` | `201` aur kitaab apni id ke saath: is stall ki ab tak ki sabse badi id se ek zyada, khaali stall par `1` |
| `POST /books/1/sold` | kitaab, `"soldOn": "2026-03-08"` ke saath, ya `404` aur `{"error": "No such book"}` agar wo hai hi nahi ya bik chuki |
| `GET /sales` | biki hui kitaabein apne `soldOn` ke saath, pehle biki pehle |

- Ek stall par jo hota hai wo doosre par kabhi nahi dikhta, jabki `server.js` dono ko **wahi ek list** deta hai. List aur uski kitaabein waisi hi rehti hain jaisi di gayi thi.
- Bikri par wahi din likha jaata hai jis din wo hui, aur `tell` ek baar call hota hai, `"Ravi Book Corner: Wings of Fire"` ke saath.
- Kitne bhi stall ban sakte hain, server chalte waqt bhi.

Jo bhi bheja jaata hai wo sahi hota hai. `server.js` (ye `process.env.PORT` par sunta hai) aur `box.json` diye hue hain aur read-only hain. Aap `express` import kar sakte hain.
