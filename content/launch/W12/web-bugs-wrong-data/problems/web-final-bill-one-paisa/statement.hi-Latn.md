> **Rashid Khan, dulhan ke chacha, bill 108 se**
>
> Bill ₹1,00,000.00 ka hai, teen families me baantna hai. Aapki teeno slips par ₹33,333.33 likha hai. Ye hua ₹99,999.99, aur aapka cashier ek paisa baaki rahte bill band nahi karega!
>
> Bill par "Paneer Tikka" bhi likha hai. Aapne October me us dish ka naam "Paneer Angara" kar diya tha, aur kitchen sheet par naya naam hai. Mere mehmaan poochhenge ki tikka kahan hai. Price wahi hai jo humne tay kiya tha, use rehne dein.

> **Shabnam, office se**
>
> Saath me ye bhi: Saxena, bill 109, ke liye maine diesel ₹1,050.10 likha aur bill ne ₹1,050.09 dikhaya. Maine use phir hata diya. Band ke ₹5,000 sahi aaye the.

**Pata lagao kyun, aur theek karo.** Jawabon me saare amounts poore paise me hain.

| Request | Jawab |
|---|---|
| `GET /api/bookings/108/bill` | `200` aur `{"no", "family", "date", "lines", "extras", "total", "slips"}`, lines `{"name", "plates", "rate", "paise"}`, extras `{"name", "paise"}` aur slips `{"family", "paise"}` |
| `POST /api/bookings/109/extras`, body `{"name": "Diesel", "rupees": "1050.10"}` | `201` aur naya bill |
| `GET /api/bookings/108/kitchen` | `200` aur `{"name", "plates"}` ki list |
| `GET /api/bookings?dish=angara` | `200` aur `[{"no", "family", "date"}, …]`, date ke order me: wo bookings jinki kisi dish ke naam me ye aata hai, chhote-bade letters se farak nahi |
| `PATCH /api/menu/paneer`, body `{"name": "…"}` | `200` aur dish |

- Slips ka jod hamesha total ke barabar hai. Kisi do me ek paise se zyada ka farak nahi, aur extra paisa pehli families deti hain.
- Har jagah, search me bhi, dish ka wahi naam hai jo abhi menu par hai. Menu par na ho to booking wala naam rehta hai.
- Rate wahi rehta hai jo tay hua tha.
- `rupees` me decimal ke baad zyada se zyada do digits, warna `400`. Anjaan booking ya dish: `404`. Mana karne ke jawab me `error` hota hai.

Server `process.env.PORT` par sunta hai; database: `process.env.MONGO_URL`; packages: `express`, `mongodb`.
