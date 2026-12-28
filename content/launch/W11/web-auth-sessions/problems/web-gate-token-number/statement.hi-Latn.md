Society ke gate par aap apne flat ka password ek baar batate ho aur number wala ek token milta hai. Uske baad token hi kaafi hai. Par number 1, 2, 3 hain, isliye jo apne token par `2` likh le, use padosi maan liya jaata hai.

Website bhi yahi karti hai: login ke baad wo ek chhota text bhejta hai, yaani **cookie**, aur browser use har request ke saath wapas bhejta hai. Yahan cookie `sid` me token ka number hai, jise **session id** kehte hain. **`sessions.js` ko aise badlo ki koi id na guess kar sake, na apni taraf se bana sake.**

- `startSession(flat)` har login par ek nayi id deta hai, jo text hai. Flat do baar login kare to dono ids chalti hain.
- `findSession(id)` us id ka flat deta hai, ya `undefined` agar server ne wo id kabhi di hi nahi.
- Id `node:crypto` ke kam se kam 16 random bytes se banti hai, aur kam se kam 22 characters lambi hoti hai. `Math.random` use nahi hota.
- Id apne owner ke baare me kuch nahi batati. Flat sirf server jaanta hai, apni memory me.

`server.js` me ye diya hua hai, jahan `idLength` aapki id ki lambai hai:

| Request | Jawab |
|---|---|
| `POST /login`, body `{"flat": "A-201", "password": "warm rotis in the tin"}` | `200`, aur cookie |
| `GET /me`, cookie ke saath | `200` aur `{"name": "Suresh", "flat": "A-201", "idLength": 43}` |
| `GET /me`, bina cookie ke ya anjaan id ke saath | `401` |

Server `express` aur `cookie-parser` use karta hai, aur `process.env.PORT` par sunta hai.
