Annapurna Gas, Satna ke Shri Verma ne do shikayat bheji:

> Ramadhar Shukla (ST-20418) pin bhool gaye, 6:05 pm par hamara SMS aaya aur naya pin chuna. 6:20 par pote ne **wahi SMS** khola aur ek aur pin rakh diya. Shukla ji apne account me nahi ja paaye!
>
> Nasreen Siddiqui ko hamare asli sign-in page ka link mila: `/signin?next=//annapurna-gas.example/pin`. Sign in karke wo kisi anjaan ke page par pahunchi, jo hamare jaisa hai aur pin phir maangta hai.

**App ko kaise chalna chahiye**

- `POST /api/pin/forgot` `{"consumer"}` hamesha `202` deta hai. `GET /ops/outbox` bheje hue SMS ki list hai, naya aakhir me: `{"to", "token", "text"}`.
- `POST /api/pin/reset` `{"token", "pin"}` `204` deta hai aur us customer ke saare sign-in khatam karta hai. Pin char digit ka nahi: `400`, link chalta rehta hai.
- Link ek baar chalta hai, 30 minute tak, aur customer ka sirf sabse naya. Baaki: `410`. Doosron ke links waise hi rehte hain.
- `POST /api/signin` `{"consumer", "pin", "next"}` `200` aur `goTo` deta hai, jahan page aage jaata hai: `next` jaisa aaya waisa, agar hamari site ka path hai (`/?month=2026-09`), warna `/`. Galat pin: `401`.

Try: `ST-20418` pin `4186`, `ST-20733` pin `7302`. Fixed files: `sms.js` (SMS company ki jagah), `clock.js`, style sheet.

**Wajah dhundho aur use theek karo; baaki har jawab waisa hi rehna chahiye.**
