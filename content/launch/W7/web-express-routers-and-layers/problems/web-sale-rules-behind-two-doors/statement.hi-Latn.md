Farida kitabein ek counter par bechti hai jo HTTP bolta hai, aur Sunday ko ek till par jo plain text bhejta hai. Dono ek hi shelf se, ek hi niyam se bechte hain. **`service.js` me `sell(lines)` likho aur `routes.js` poora karo.**

`sell` `{bookId, copies}` ki list leta hai, shelf se kitabein uthata hai, sale save karta hai aur use return karta hai. `till.js` bhi use call karta hai, isliye use request ka kuch pata nahi. Niyam toote to wo `code` wala error throw karta hai, is table me jo sabse upar ho:

| `code` | Kab | Status |
|---|---|---|
| `empty-sale` | `lines` hai hi nahi, list nahi hai, ya khaali list hai | `400` |
| `bad-copies` | koi `copies` 1 ya usse bada poora number nahi hai | `400` |
| `no-such-book` | koi `bookId` shelf par nahi hai | `404` |
| `not-enough` | jitni maangi utni copies nahi hain | `409` |

`total` saari copies ka daam hai. Ek sale me, saare titles milakar, 5 copies se wo daswa hissa kam hota hai, poore rupaye tak neeche round karke.

**Counter:** `POST /sales`, is body ke saath,

```json
{"lines": [{"bookId": 1, "copies": 2}, {"bookId": 3, "copies": 1}]}
```

deta hai `201` aur `{"id": 1, "lines": [...], "total": 330}`, lines waisi hi jaisi aayi thi. Niyam toote to uska status aur `{"error": "not-enough"}`.

**Till:** `1x2 3x1`, `POST /till` par bheja gaya, `SOLD 330` deta hai, ya `NO not-enough`.

- Ek kitab do lines me ho sakti hai, aur sales ek hi pal me aa sakti hain. Jo hai nahi wo bikta nahi.
- `store.js` apne kisi error se fail ho sakta hai. Tab counter `500` aur `{"error": "trouble"}` deta hai, store ke error ka kuch nahi.
- Jo sale nahi hui, uske baad har copy shelf par wapas hai.

Baaki saari files read-only hain; `server.js` `process.env.PORT` par sunta hai. Har line ek object hai. Aap `express` import kar sakte hain.
