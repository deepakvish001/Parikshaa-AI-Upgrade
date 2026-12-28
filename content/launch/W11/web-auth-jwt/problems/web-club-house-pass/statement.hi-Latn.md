Ek housing society ke club house ka apna chhota server hai. Wo logged in logon ki list nahi rakhna chahta: pass member ke paas rehta hai, aur pass khud apna saboot hota hai. Ab tak koi bhi ghar baithe pass likh sakta tha. **`pass.js` me login par pass banao, aur club ke har page se pehle use check karo.**

Mushkil kaam `jsonwebtoken` package karta hai. `jwt.sign(data, secret)` signed pass deta hai; `jwt.verify(pass, secret)` data wapas deta hai, aur pass sahi na ho to error throw karta hai. Secret `process.env.PASS_SECRET` me hai.

| Request | Jawab |
|---|---|
| `POST /login`, saath me `flat`, `password` | `200` aur `{"pass": "…"}` |
| `GET /club/bookings`, header `Authorization: Bearer <pass>` ke saath | `200`, ya `401` |

```json
{"name": "Thoiba", "bookings": [{"hall": "Party hall", "slot": "Sat 18:30"}]}
```

- `makePass(member)` `HS256` se sign karta hai. Pass me `sub` (member ki `id`) aur `name` hote hain, member ke baare me aur kuch nahi.
- `needPass` sahi pass ka content `req.member` me rakhta hai aur aage badhta hai.
- `Bearer` word capital ya small letters me ho, dono chalte hain. Koi aur word ho, ya word hi na ho, to mana hai.
- Pass nahi hai, toota, badla hua ya bina signature ka hai, ya kisi aur secret se sign hua hai: `401`, header `WWW-Authenticate: Bearer` aur `{"error": "Please show your club pass"}`.
- Restart se pehle bana pass baad me bhi chalta hai.

`/practice` wale paths pass ke andar dekhte hain aur jhoothe pass banate hain. Packages: `express`, `jsonwebtoken`. Server `process.env.PORT` par sunta hai.
