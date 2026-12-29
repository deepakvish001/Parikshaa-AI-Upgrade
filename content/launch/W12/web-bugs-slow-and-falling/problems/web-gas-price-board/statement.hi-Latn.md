**Dhoondho ki price board fail kyun hota ya atka kyun rehta hai, aur theek karo; baaki har jawab waisa hi rahe.** Dealer kehta hai:

"Hamara price board aath baje sahi hota hai: 14.2 kg, ₹911. Koi page dobara kholta hai aur padhta hai 'Something went wrong'. Thodi der baad ek baar sahi, phir galat. Aur Friday ko oil company ka computer band tha, aur board poora din pahiya ghumata raha! Purane daam chalte, agar board ye bata de."

**App ko kaise chalna chahiye**

- `GET /api/prices` deta hai `{"date": "2026-11-16", "cylinders": [{"size": "14.2 kg", "rupees": 911}, …], "old": false}`.
- Daam 10 minute tak taaze rehte hain. Tab tak company se dobara nahi poochha jaata; ek saath khule das board ek hi sawaal karte hain.
- Agar company fail ho, ya uska **poora** jawab `patience()` ms me na aaye, to aakhri pata daam `"old": true` ke saath jaate hain. Agar koi daam pata hi nahi, to `503` aur `{"error": "…"}`.
- Failure kabhi yaad nahi rakha jaata: agla board phir se poochhta hai.
- `/api/bookings` hamesha chalta hai.

Fixed hain: data, style sheet, `clock.js` (`patience()` badal sakta hai: har baar poochho), `company.js` (company ki jagah) aur `routes/ops.js`, jisse aazma sakte ho: `POST /ops/company {"mode": "silent"}` (ya `fails`, `halfway`, `answers`), `POST /ops/clock {"minutes": 11}` ya `{"patience": 100}`. `GET /ops/company` sawaal ginta hai, `asked`, aur `hungUp`: wo chuppiyan jo company ne khud khatam ki, 1.5 second baad. Uska intezaar kabhi nahi.
