Ek housing society ke log apni Town ID se sign in karte hain, isliye society koi password nahi rakhti. Pichhle hafte Meenal ne padosi ka bheja link khola aur bina pata chale us padosi ke naam se sign in ho gaye. Phir jo car number unhone likha, wo galat account me gaya. **`signin.js` ke dono routes theek karo.**

1. `GET /signin` ka jawab `302` hai, `town.page` par, is query ke saath: `response_type=code`, `client_id`, `redirect_uri` aur `state`, jo 22 ya zyada characters ka random text hai, har baar naya.
2. Town ID person se poochta hai, phir browser ko `code` aur usi `state` ke saath `GET /signin/back` par bhejta hai.
3. Aap `swapCode` se code ke badle person lo, `startSession(req, res, person)` bulao aur `302` se `/me` par bhejo.

| `GET /signin/back` par | Jawab |
|---|---|
| Sab sahi hai | `302`; phir `GET /me` deta hai `{"townId": "t-104", "name": "Meenal"}` |
| `state` hai nahi, pehle use ho chuka, ya wo nahi jo is browser ko mila tha | `400` |
| `state` sahi, par code ki jagah `error=access_denied` | `403` |
| `state` sahi, par `swapCode` error throw karta hai | `400` |

- Har error JSON hai jisme `error` me ek text hai. Usse na koi sign in hota hai, na sign out.
- Sirf sahi `state` par `swapCode` bulao.
- Aapki cookies me `HttpOnly`, `Secure` aur `SameSite=Lax` hon.
- `town.clientSecret` sirf `swapCode` ko jaata hai, kisi address ya jawab me kabhi nahi.

`town` `settings.js` me hai. `town.js` isi server par Town ID ka kaam karta hai. `POST /practice/neighbour` waisa ek link deta hai.

Packages: `express`, `cookie-parser`. Server `process.env.PORT` par sunta hai.
