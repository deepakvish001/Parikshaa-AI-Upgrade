**Suresh Namdeo, Annapurna Gas, Chhatarpur:**

"Hamare showroom ka price board aath baje sahi hota hai: 14.2 kg, ₹911. Koi page dobara kholta hai aur padhta hai 'Something went wrong'. Thodi der baad ek baar sahi, phir galat. Aur Friday ko oil company ka computer band tha, aur board poora din pahiya ghumata raha! Purane daam bhi chal jaate, agar board bata de ki purane hain."

**App ko kaise chalna chahiye**

- `GET /api/prices` deta hai `{"date": "2026-11-16", "cylinders": [{"size": "14.2 kg", "rupees": 911}, …], "old": false}`.
- Daam 10 minute tak taaze rehte hain. Tab tak company se dobara nahi poochha jaata; ek saath khule das board ek hi sawaal karte hain.
- Agar company fail ho, ya uska **poora** jawab 300 ms me na aaye, to aakhri pata daam `"old": true` ke saath jaate hain. Agar koi daam pata hi nahi, to `503` aur `{"error": "…"}`.
- Failure kabhi yaad nahi rakha jaata: agla board phir se poochhta hai.
- `/api/bookings` chalta hai, company kuch bhi kare.

Fixed hain: `clock.js`, `company.js` (company ke computer ki jagah), data, style sheet, aur `routes/ops.js`, jisse aazma sakte ho: `POST /ops/company {"mode": "silent"}` (ya `fails`, `halfway`, `answers`), `POST /ops/clock {"minutes": 11}`, aur `GET /ops/company`, jahan `asked` sawaal ginta hai.

**Wajah dhoondho aur theek karo; baaki har jawab waisa hi rehna chahiye.**
