**`guard.js` me `ownPagesOnly` poora karo taaki badlaav (har badlaav `POST` ya `PUT` hai) sirf hamare apne pages se ho.** `https://news.clinic.example` ke form se ek appointment cancel ho gaya; wo page koi aur sambhalta hai. Browser ke liye wo hamari hi **site** hai, isliye `SameSite=Lax` login cookie saath chali gayi.

`ownPagesOnly` sabse pehle chalta hai, `/login` se bhi. Ye request ko aage jaane deta hai, ya `403` aur `{"error": "..."}` deta hai, shabd tumhare; tab kuch nahi badalta.

Niyam isi kram me dekho. Jo pehle lagu ho, wahi tay karta hai.

| Request | Nateeja |
|---|---|
| `GET`, `HEAD`, `OPTIONS` | aage jaati hai |
| `Authorization: Bearer …`, `Cookie` header hai hi nahi: hamari mobile app | aage jaati hai |
| `Sec-Fetch-Site` me `same-origin` ya `none` | aage jaati hai |
| `Sec-Fetch-Site` me kuch aur | `403` |
| `Sec-Fetch-Site` nahi, aur `Origin` bilkul hamara origin | aage jaati hai |
| Baaki sab | `403` |

`Sec-Fetch-Site` aur `Origin` browser khud likhta hai; page badal nahi sakta. Purane browser sirf `Origin` bhejte hain.

Hamara origin `SITE_URL` (`settings.js`) me hai, jisme path ho sakta hai: `https://www.clinic.example/booking`. Ise `Host` se kabhi mat lo.

**Example.** Kavita logged in hai. `Sec-Fetch-Site: same-site` ke saath `POST /appointments/a1/cancel` par `403` milta hai, aur `a1` `booked` rehta hai. `same-origin` ke saath `303` milta hai, aur `a1` `cancelled` hota hai.

Aap `express` aur `cookie-parser` use kar sakte hain. Server `process.env.PORT` par sunta hai.
