Ek society ki website par kisi ne request me `"role": "secretary"` jod diya, aur secretary ban gaya. Office ne role wapas le liya, par khule login me wo bana raha.

**`people.js` aur `who.js` ko aise theek karo ki koi apna role khud na chune, aur wapas liya role turant chala jaaye.**

| Request | Body | Jawab |
|---|---|---|
| `POST /people` | `flat`, `name`, `phone`, `password` | `201` aur person, ya `409` agar flat sign up kar chuka hai |
| `PATCH /me` | `name`, `phone` ya dono | `200` aur person |
| `PUT /people/:id/role` | `role` | `200` aur person, ya `404` |
| `GET /me` | | `200` aur person |
| `GET /people` | | `200` aur sab log |

```json
{"id": "p3", "flat": "C-309", "name": "Dorji", "phone": "55013", "role": "resident", "approved": true}
```

- Pehle do sirf table wale fields lete hain. Koi aur field ho, jaise `role`, `id` ya `approved`, aur doosre me `flat`, to jawab `400` hai aur kuch nahi badalta. Value khaali ho ya text na ho, tab bhi yahi.
- Naya person `resident` hai, aur uska `approved` `false` hai.
- `PUT` aur `GET /people` sirf secretary bhej sakta hai: baaki ko `403`, aur bina login ke `401`. Role `store.js` ke `roles` me se ek ho, warna `400`.
- Badla hua role, naam ya phone agli hi request se maana jaata hai, khule logins me bhi.

Har error `{"error": "…"}` hai, shabd aapke apne. `store.js` aur `only.js` diye hue hain. Packages: `express`, `cookie-parser`, aur chaho to `zod`. Server `process.env.PORT` par sunta hai.
