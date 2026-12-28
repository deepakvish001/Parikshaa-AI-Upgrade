Kavita Borude Nevasa me Shri Annakshetra trust ke Sunday ke khane ke tokens deti hain:

> "Hamare hall me 120 seats hain. 6 December ko **131 log token lekar aaye**, aur gyarah ne seedhiyon par khaya. Screen kehti hai 124 taken! 120 seats me kaise? Aur kitchen ki list 131 kehti hai. Bookings Monday ko chhe baje khulti hain, aur us ek minute me sab dabate hain."

**App ko kaise chalna chahiye**

- `GET /api/sittings/dec-06` `seats`, `taken` aur `left` (kabhi 0 se neeche nahi) dikhata hai. `taken` hamesha booked tokens ka jod hai, wahi jo `/api/sittings/dec-06/kitchen` me `plates` hai.
- `POST /api/sittings/dec-20/bookings` `{"name": "Asha", "phone": "9000000301", "seats": 4}` book karta hai: `201` aur ek `token`. Ek saath kitne bhi log dabayen, koi sitting apni seats se zyada nahi bharti: jagah nahi, to `409`.
- Ek phone ki ek sitting me ek hi booking hoti hai; doosri par `409`. Cancel karne ke baad wo phir book kar sakta hai.
- `POST /api/bookings/104/cancel` `200` deta hai, chahe kitni baar dabaya jaaye. Seats ek hi baar wapas aati hain.
- Server jaise hi jawab dene lage, purani kitaabein bhi sahi hain. Tokens chalte rehte hain, 120 se upar bhi. Sirf jahan ek phone ke paas ek sitting me do hain, wahan baad wala `cancelled` hai.

`db.js` aur `public/style.css` fixed hain: hamara database door hai, isliye har jawab me ek pal lagta hai. Packages: `express`, `mongodb`. Server `process.env.PORT` par sunta hai.

**Wajah dhoondho aur theek karo; baaki har jawab waisa hi rehna chahiye.**
