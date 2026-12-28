**Harjit Kaur, Annapurna Gas, Hoshiarpur:**

"Aath baje main program chalu karti hoon aur sab theek hota hai. Dopahar tak har button **Something went wrong** kehta hai, sabke liye, seedhi si waiting list par bhi. Hum use band karke phir chalate hain, aur wo teen baje tak theek rehta hai. Ek shaant Sunday ko poora din chala. Par 1 December ko aadha sheher aa gaya: koi purani kitaab se number padh raha tha, koi pehle hi book kar chuka tha. Saadhe nau tak sab band."

**App ko kaise chalna chahiye**

- `GET /api/consumers/2417` consumer dikhata hai; anjaan ho to `404`.
- `POST /api/bookings` `{"no": "2417"}` cylinder book karta hai: `201`. Anjaan consumer `404`; jo pehle se wait kar raha hai `409`. `GET /api/bookings` batata hai ki kaun wait kar raha hai.
- `POST /api/bookings/2417/delivered` wait khatam karta hai: `200`; kuch book na ho to `409`.
- `GET /api/godown` `{"full": 46}` deta hai; `PUT` usi body ke saath nayi ginti save karta hai. 0 se shuru hone wale poore number ke alawa kuch bhi `400` hai.
- Hamari database company ke plan me **ek saath paanch hi clients khule** reh sakte hain. Itne poore din kaafi hone chahiye, requests kitni bhi aayen, ek ke baad ek ya ek hi pal me bees. `GET /ops/clients` `{"open": …, "opened": …}` dikhata hai.

`driver.js` us company ki file hai, hamari nahi, aur waisi hi rehti hai; `public/style.css` bhi. Packages `express` aur `mongodb` hain. Server `process.env.PORT` par sunta hai.

**Wajah dhoondho aur theek karo; baaki har jawab waisa hi rehna chahiye.**
