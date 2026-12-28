Ek housing society ki complaint book web par hai. Visitor turant likh sakta hai, aur login sirf bhejne ke liye karta hai. Abhi login par draft kho jaata hai. Isse bhi buri baat: kisi ne apni cookie padosi ke browser me daal di, padosi ke login ka intezaar kiya, aur khud bhi logged in ho gaya.

**`session.js` ko theek karo: login ke baad draft wahi rahe, par id wahi na rahe.** `withSession` har visitor ko session deta hai. Password sahi hone par login route `logIn` bulata hai; us route ke liye `withSession` nahi chalta.

| Request | Jawab |
|---|---|
| `PUT /draft`, body `{"text": "…"}` | `200` aur draft |
| `GET /draft` | `200` aur `{"text": "The lift stops at 3"}`; draft na ho to text `""` hai |
| `POST /login`, body me `flat`, `password` | `200`, ya `401` |
| `GET /me` | `200` aur `{"flat": "E-102"}`, ya `401` |
| `POST /complaints` | `201`: draft bhej deta hai |

- Har login cookie `sid` me nayi id deta hai, aur login se pehle likha draft saath jaata hai. Draft na ho to wo `""` hai.
- Agar pehle se koi logged in tha, to uska draft agle person ko nahi milta.
- Uske baad purani id anjaan hai: `GET /me` ka jawab `401` hai, aur `GET /draft` ka khaali text.
- Id sirf server banata hai. Anjaan id wale visitor ko nayi id ke saath naya session milta hai.
- Galat password se kuch nahi badalta.
- Cookie me `HttpOnly`, `Secure`, `SameSite=Lax` aur `Path=/` bane rehte hain.

Packages: `express` aur `cookie-parser`. Server `process.env.PORT` par sunta hai.
