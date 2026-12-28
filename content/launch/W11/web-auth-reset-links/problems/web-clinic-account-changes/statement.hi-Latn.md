Clinic ke staff ko account page mil raha hai. Dono form password phir se poochhein. **`account.js` poora karo**; baaki har file di hui hai. `/account/…` par login insaan `req.person` me hai.

| Request | Body | Jawab |
|---|---|---|
| `POST /account/password` | `{"oldPassword", "newPassword"}` | `204` |
| `POST /account/email` | `{"password", "email"}` | `202`, JSON aapka apna |
| `POST /confirm-email` | `{"token"}` | `200` aur `{"email": "farida.s@post.example"}` |

**Password.** Purana password galat: `403`. Naya 10 characters se chhota, ya wahi: `400`. `204` ke baad:

- is insaan ke baaki sessions khatam; ye browser **nayi session id** ke saath chalta hai, purani id bekaar;
- uske saare khule links khatam: reset aur email badlaav.

**Email.** Password galat: `403`. Warna naye address ko link `<SITE_URL>/confirm-email?token=<token>` (32 ya zyada random bytes) milta hai, purane ko bina link ki soochna. Email **sirf `/confirm-email` par** badalta hai, bina login ke.

- Link ek baar, 60 minute tak chalta hai; nayi request use khatam karti hai. Warna `400`.
- Tab tak address kisi aur ka ho: `409`, kuch nahi badalta. `/account/email` ye nahi batata; wo `202` deta hai.
- Badlaav ke baad uske saare khule links khatam; sessions rehte hain.

Field gayab: `400`. Har inkaar ki body `{"error": "…"}` hai.

Aap `express` aur `zod` use kar sakte hain, aur `bench.js` ka `now()`. `/bench/...` sirf is exercise ke liye hai: wo ghadi aage badhata hai aur outbox dikhata hai. Asli server me aisa kuch nahi hota.
