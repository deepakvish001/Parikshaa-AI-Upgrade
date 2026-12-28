**Raghunath Shastri, trustee, Shri Annakshetra kitchen, Wai:**

"Monday, 9 November ko Kunal naam ka ek ladka hamare page se juda. Shaam tak wo sabko bata raha tha ki hamare paas kitna chawal hai: usne store-room ka ledger khol liya tha, jo sirf hamari storekeeper Sulochana-tai dekh sakti hain. Register me wo storekeeper likha tha. Unhone use banaya hi nahi, aur judne wale form me to role poochha bhi nahi jaata!

Ye dekhte hue ek aur cheez dikhi. `/api/volunteers` jo bhejta hai usme har naam ke saath letters aur digits ki lambi kataarein hain. Wo har volunteer ko kyun milein? Maine Kunal ka naam kaat diya hai; wo phir se judega."

**App ko kaise chalna chahiye**

- `POST /api/volunteers` `{"name", "phone", "days", "password"}` se judte hain: `201`. Shuru me har koi `volunteer` hota hai.
- `PATCH /api/me` aapka apna `name`, `phone` ya `days` badalta hai: `200`. Dono me aur jo kuch bhi bheja jaaye use ignore karna hai, mana nahi.
- Role sirf storekeeper badalta hai: `PUT /api/volunteers/2/role` `{"role": "storekeeper"}`, aur `GET /api/ledger` bhi sirf storekeeper padhta hai. Baaki logon ko `403`.
- Volunteer jahan bhi bheja jaaye, usme theek ye hon: `id`, `name`, `phone`, `days`, `role`. List me, `GET /api/me` me, aur judne, sign in karne aur har badlaav ke jawab me.
- `POST /api/sign-in` `{"phone": "9800000101", "password": "brass-lamp"}` Sulochana hain. Devdatta `9800000102` hain, `sunday-rotis`.

`data/` aur `public/style.css` fixed hain: kitchen ke apne records, aur page ka look. Server `process.env.PORT` par sunta hai.

**Wajah dhoondho aur theek karo; baaki har jawab waisa hi rehna chahiye.**
