Pehle society ka notice board kaanch ke peeche hota tha, aur chaabiyan sirf committee ke paas hoti thi. Web par wo sabke paas hain. Pichhle hafte kisi ne paani wala notice hata diya.

**`only.js` me `only` likho.** `only("secretary", "treasurer")` ek middleware deta hai, un logon ke liye jinke paas inme se koi ek role hai. `server.js` use teen routes ke aage pehle se lagata hai, is table ke roles ke saath:

| Request | Kaun kar sakta hai | Jawab |
|---|---|---|
| `GET /notices` | sab, bina login ke bhi | `200` aur list |
| `POST /notices`, body me `text` | secretary, treasurer | `201` aur notice |
| `PUT /notices/:id/top` | watchman, secretary, treasurer | `200`; notice sabse upar aa jaata hai |
| `DELETE /notices/:id` | secretary | `204` |

Notice aisa dikhta hai: `{"id": 3, "text": "The lift is repaired", "by": "Salim"}`.

- Koi logged in nahi hai: `401`.
- Koi logged in hai, par uske paas inme se koi role nahi: `403`.
- Dono jawab `{"error": "…"}` hain, shabd aapke apne, aur board jaisa tha waisa hi rehta hai.
- Role shuru se aakhir tak wahi shabd hona chahiye. `secretary-helper` alag hai, `secretary` alag.
- Role wahi hai jo `req.person` me hai. Bhejne wala apne role ke baare me jo likhe, uski koi ginti nahi.

`login.js` diya hua hai. Wo har route se pehle `req.person` set karta hai: `{id, flat, name, role}`, ya `null` agar koi logged in nahi hai. Har person ka ek role hai. Packages: `express` aur `cookie-parser`. Server `process.env.PORT` par sunta hai.
