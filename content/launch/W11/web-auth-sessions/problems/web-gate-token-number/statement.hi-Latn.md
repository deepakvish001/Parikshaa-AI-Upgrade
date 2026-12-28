Society ke gate par aap apna password ek baar batate ho aur number wala ek token milta hai. Uske baad token hi kaafi hai. Par number 1, 2, 3 hain, isliye jo `2` likh le, use padosi maan liya jaata hai.

Website bhi yahi karti hai: login ke baad wo ek chhota text bhejti hai, yaani **cookie**, aur browser use har request ke saath wapas bhejta hai. Cookie `sid` me yahi number hai, jise **session id** kehte hain. **`sessions.js` ko aise badlo ki koi id na guess kar sake, na khud bana sake.**

- `startSession(flat)` har login par ek nayi id deta hai, jo text hai. Ek flat ke do login dono chalte hain.
- `findSession(id)` us id ka flat deta hai, ya `undefined` agar server ne wo id kabhi di hi nahi.
- Id `node:crypto` ke kam se kam 16 random bytes se banti hai, `Math.random` se nahi, aur 22 ya zyada characters ki hoti hai.
- Koi do ids ek jaisi nahi dikhti, restart ke aar-paar bhi nahi. `POST /practice/compare` ginta hai ki 100 me se kitni jagah wahi letter hai: 50 se kam sahi hai.
- Id apne owner ke baare me kuch nahi batati.

`server.js` diya hua hai:

| Request | Jawab |
|---|---|
| `POST /login`, body `{"flat": "A-201", "password": "warm rotis in the tin"}` | `200`, aur cookie |
| `GET /me`, cookie ke saath | `200` aur `{"name": "Suresh", "flat": "A-201", "idLength": 43}` |
| `GET /me`, bina cookie ke ya anjaan id ke saath | `401` |

Packages: `express`, `cookie-parser`. Server `process.env.PORT` par sunta hai.
