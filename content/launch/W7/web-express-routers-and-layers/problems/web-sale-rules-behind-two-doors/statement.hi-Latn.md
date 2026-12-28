Farida second-hand kitaabein ek counter par bechti hai, jiska program HTTP bolta hai, aur Sunday ko ek till par, jo plain text bhejta hai. Dono ek hi shelf se bechte hain, isliye dono par wahi niyam chalne chahiye. **`service.js` me `sell(lines)` likho aur `routes.js` poora karo.**

`sell` `{bookId, copies}` ki list leta hai, shelf se kitaabein uthata hai, sale save karta hai aur use wapas deta hai. Use request aur response ka kuch pata nahi: `till.js` bhi use call karta hai. Niyam toote to wo `code` wala error throw karta hai; kai toote hon to jo is table me upar hai:

| `code` | Kab | Status |
|---|---|---|
| `empty-sale` | `lines` hai hi nahi, list nahi hai, ya khaali list hai | `400` |
| `bad-copies` | koi `copies` 1 ya usse bada poora number nahi hai | `400` |
| `no-such-book` | koi `bookId` shelf par nahi hai | `404` |
| `not-enough` | jitni maangi utni copies nahi hain | `409` |

`total` saari copies ka daam hai. Ek sale me, saare titles milakar, 5 copies se wo daswa hissa kam hota hai, poore rupaye tak neeche round karke.

**Counter:** `POST /sales`, body `{"lines": [{"bookId": 1, "copies": 2}, {"bookId": 3, "copies": 1}]}`, deta hai `201` aur `{"id": 1, "lines": [...], "total": 330}`, lines waisi hi jaisi aayi thi. Niyam toote to uska status aur `{"error": "not-enough"}`.

**Till:** `1x2 3x1`, `POST /till` par bheja gaya, `SOLD 330` deta hai, ya `NO not-enough`.

- Ek kitaab do lines me ho sakti hai. Sales ek hi pal me aa sakti hain. Jo hai nahi wo bikta nahi.
- `store.js` apne kisi error se fail ho sakta hai. Tab counter `500` aur `{"error": "trouble"}` deta hai, store ke words ya code ke bina.
- Jo sale nahi hui, chahe wajah kuch bhi ho, uske baad har copy shelf par wapas hai.

`GET /books` taiyaar hai. `store.js`, `till.js`, `server.js` (ye `process.env.PORT` par sunta hai) aur `books.json` diye hue hain aur read-only hain. Har line ek object hai. Aap `express` import kar sakte hain.
