> **Harish Dubey, dulhan ke pita, booking 104 se**
>
> Friday shaam ko maine train se ₹25,000 diye. Page par kuch hila nahi, to maine **Pay advance** ek baar aur dabaya. Mere bank ne ₹25,000 do baar kaat liye.
>
> Sunday ko maine ₹40,000 diye aur ek hi baar dabaya! Page ne kaha "The connection is slow, trying again…", aur phir se do baar kat gaye. Aapka office kehta hai ki usi waqt server restart ho raha tha.
>
> Mere saale ke page ne bhi Monday ko phir try kiya tha, aur unse ek hi baar liya gaya.

**Pata lagao kyun, aur theek karo.** Page bahut saare phones par khula hai: jo wo bhejta hai wo waisa hi rahega.

| Request | Jawab |
|---|---|
| `POST /api/payments`, header `Idempotency-Key: dubey-friday`, body `{"booking": 104, "rupees": 25000}` | `201` aur `{"id": "…", "booking": 104, "rupees": 25000, "receipt": "AB-…"}` |
| `GET /api/bookings/104` | `200` aur booking, saath me `paid`, `balance` aur uski `payments`, sabse purani pehle |

- Page har payment ke liye nayi key banata hai, aur usi payment ko phir try karte waqt wahi key bhejta hai.
- Wahi key phir se, chahe usi pal ya restart ke baad: `201` aur pehla jawab, wahi `id`. Bank se ek hi baar paise kat-te hain.
- Wahi key doosri booking ya amount ke saath: `422`. Doosri key doosri payment hai, chahe amount wahi ho.
- Bank jawab na de: `502`, kuch save nahi hota, wahi key baad me pay kar sakti hai.
- Key na ho, ya `rupees` 1 se shuru hone wala poora number na ho: `400`. Anjaan booking: `404`.
- Har mana karne ka jawab `{"error": "..."}` hai.

`lib/bank.js` bank ki jagah hai aur use badla nahi ja sakta; wo `charges` collection me likhta hai. Server `process.env.PORT` par sunta hai; database: `process.env.MONGO_URL`; packages: `express`, `mongodb`.
