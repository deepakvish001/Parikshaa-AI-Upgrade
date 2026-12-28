Sunday book market ki ek hi API do tarah ke logon ke liye hai. Stalls koi bhi dekh sakta hai; kiraya sirf market office ke liye hai, jo ek key bhejta hai. Office ke routes likhe hue hain, par wo key nahi maangte aur abhi serve bhi nahi hote. **`office.js` aur `server.js` poora karo.**

Key `process.env.OFFICE_KEY` me hai aur `X-Office-Key` header me aati hai.

| Request | Kaun | Jawab |
|---|---|---|
| `GET /stalls`, `GET /office-hours` | koi bhi | jaisa abhi hai |
| `GET /office/dues` | office | `200` aur wo stalls jinka kiraya baaki hai |
| `POST /office/dues/3/paid` | office | `200` aur `{"id": 3, "name": "Old Is Gold Novels", "due": 0}`, ya `404` |
| `GET /office/calls` | office | `200` aur `{"calls": 3}` |

- `/office/` ke andar bina key ya galat key wali request ko `401` aur `{"error": "Office key needed"}` milta hai, aur kuch nahi badalta. Ye us office address par bhi laagu hai jo hai hi nahi.
- Sahi key ke saath, jo office address nahi hai use `404` milta hai.
- Koi bhi doosra anjaan address, jaise `/tea`, `404` aur `{"error": "Not found"}` paata hai, key ho ya na ho.
- Express ke liye `/OFFICE/dues` aur `/office/dues` ek hi address hain. Wo bhi utna hi band hona chahiye.
- `calls` un requests ko ginta hai jo server shuru hone ke baad `/office/` ke andar sahi key ke saath aayi, ye wali bhi, aur kisi aur ko nahi.

`street.js`, `market.js` aur `stalls.json` diye hue aur read-only hain. Server `process.env.PORT` par sunta hai. Aap `express` import kar sakte hain.
