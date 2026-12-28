Patient login karke doctor ko visit se pehle note bhejte hain. Doosri site ka page patient ke browser se hamare form ki nakal bhijwa sakta hai. Par wo hamare page **padh nahi sakta**. Isliye har form me ek gupt **stamp** hota hai, aur wahi request chalti hai jo use wapas laaye.

**`stamp.js` aur `routes.js` poore karo.**

**Stamp**

- Andaaze se nahi milta, aur ek hi session (`req.session`) ka hota hai. Login se naya session shuru hota hai; purana stamp khatam.
- Saare khule tab chalte hain, kisi bhi kram me, baar-baar.

**Har form** jo `loginForm` ya `noteForm` banaye, error ke baad bhi, `{ stamp, typed, status, problem }` paata hai. Isse chhupa field `_stamp` bharta hai. (`X-Form-Token` me wahi hota hai, sirf checks ke liye.)

**`POST /login` aur `POST /note`**

| Request | Jawab |
|---|---|
| Session ka apna stamp, field `_stamp` ya header `X-CSRF-Token` me | aaj jaisa |
| Stamp nahi, galat, doosre session ka, do baar, ya sirf address me | `403`, kuch nahi hota |

`403` me wahi form wapas aata hai, likhe hue shabd aur sahi stamp ke saath. Stamp kitna bhi ajeeb ho, `500` nahi aata.

**Example.** Kavita ka note `_stamp=from-yesterday` ke saath aata hai: `403`, aur uske shabd form me hain. Wo dobara Send dabati hai: `303`, `/notes` par.

Aap `express` aur `cookie-parser` use kar sakte hain. Server `process.env.PORT` par sunta hai.
