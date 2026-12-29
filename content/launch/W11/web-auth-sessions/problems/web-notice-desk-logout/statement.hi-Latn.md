**`desk.js` poora karo taaki logout se login sach me khatam ho.** Abhi cookie ki copy logout ke baad bhi chalti hai. Login chalta hai, par uski cookie abhi safe nahi.

| Request | Body | Jawab |
|---|---|---|
| `POST /desk/login` | `flat`, `password` | `200` aur person, ya `401` |
| `POST /desk/logout` | | `204`, hamesha |
| `GET /me` | | `200` aur person, ya `401` |
| `POST /notices` | `text` | `201`, ya `401` |

Person aisa dikhta hai: `{"flat": "A-302", "name": "Gurleen"}`.

- Login cookie `sid` ko `HttpOnly`, `Secure`, `SameSite=Lax` aur `Path=/` ke saath bhejta hai, aur bina `Domain` ke.
- Logout ke baad browser ke paas cookie nahi rehti: wo hat jaati hai, sirf khaali nahi hoti. `GET /practice/cookies` request ke saath aayi cookies ke naam batata hai.
- Logout ke baad purani id kisi kaam ki nahi. Cookie ki copy ko `401` milta hai.
- Sirf yahi ek login khatam hota hai. Baaki log logged in rehte hain, aur wahi person doosre device par bhi.
- Logout tab bhi `204` deta hai jab koi logged in na ho, ya id anjaan ho.

`sessions.js` aapko `sessions` deta hai, ek `Map` jo id se flat batata hai. `server.js` har request par use padhta hai. Packages: `express` aur `cookie-parser`, jo `req.cookies` bharta hai. Server `process.env.PORT` par sunta hai.
