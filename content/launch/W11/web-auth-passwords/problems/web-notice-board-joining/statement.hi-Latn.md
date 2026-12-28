Log society ke notice board se email aur password dekar judte hain. Aaj wo achhe passwords ko mana kar deta hai, aur ek insaan teen baar jud chuka hai kyunki usne ek hi email teen tarah se likha. **`members.js` ke dono routes aise badlo** ki wo ye rules maanein.

| Request | Body | Jawab |
|---|---|---|
| `POST /join` | `name`, `email`, `password` | `201` aur member, `400`, ya `409` |
| `POST /login` | `email`, `password` | `200` aur member, `400`, ya `401` |

**Password**

- Judte waqt isme 15 se 128 characters hote hain, warna `400`. Login par length ka koi rule nahi hai: galat password par `401` aata hai.
- Ye bilkul waisa hi ginta hai jaisa type hua. Spaces bhi ginte hain, kinaaron ke bhi. Kuch kaata ya badla nahi jaata.
- Characters kis tarah ke hon, iska koi rule nahi hai. `one red kettles` achha password hai.

**Email**

- Kinaaron ke spaces aur capital letters se koi farq nahi padta. `  Meera@Example.com ` aur `meera@example.com` ek hi member hain: dobara judne par `409` aata hai, aur login dono se hota hai.
- Wo un spaces ke bina, small letters me rakha aur dikhaya jaata hai.

Har jawab me member bilkul aisa hai:

```json
{"name": "Meera", "email": "meera@example.com"}
```

Jo field gayab ho, khaali ho ya text na ho us par `400` aata hai, aur bina `@` ke email se judne par bhi. Ye hissa likha hua hai: use rehne do. Har error `{"error": "…"}` hai, apne shabdon me.

`hash.js` aur `store.js` diye hue hain. Server `express` use karta hai aur `process.env.PORT` par sunta hai.
