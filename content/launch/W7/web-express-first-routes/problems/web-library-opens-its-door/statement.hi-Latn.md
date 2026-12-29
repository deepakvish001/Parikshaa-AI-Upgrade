**Gaon ki library ka `server.js` poora karo** taaki ye teen address jawab dein:

| Request | Jawab |
|---|---|
| `GET /` | `Welcome to the Sonpur village library` |
| `GET /hours` | `Open 8 am to 8 pm, closed on Monday` |
| `GET /fee` | `A library card costs ₹30 a year` |

Har jawab ka status `200`, content type `text/html`, aur text bilkul yahi hota hai.

Ye server **Express** use karta hai, jo Node ke apne `http` ke upar bana ek package hai. Tumhe do call chahiye:

- `app.get("/hours", (req, res) => { ... })` ek **route** hai: jab `/hours` ke liye `GET` aata hai, Express tumhara function chalata hai. `req.url` tumhe khud compare nahi karna.
- `res.send("...")` text bhejta hai aur jawab khatam karta hai. Status `200` aur content type bhi wahi likhta hai.

`/` ka route pehle se hai, par uska text galat hai. `app.listen` bhi likha hai: server `process.env.PORT` par sunta hai.

**Express khud kya karta hai**

- `GET /hours?from=poster` ko wahi jawab milta hai jo `GET /hours` ko.
- Kisi aur address ko, jaise `/canteen` ya `/hours/today`, aur kisi aur method ko, jaise `POST /fee`, `404` milta hai. Iske liye kuch mat likho.
