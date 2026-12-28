> **Shabnam Rizvi, office, Annapurna Caterers, Lucknow se**
>
> Aaj subah Mr. Khan 12 December ki wedding ka hisaab karne aaye. Unhone do baar paise diye hain, ₹50,000 aur ₹30,000. Hamari ledger kehti hai ki unhone ₹2,40,000 diye, aur hume unhe ₹31,000 lautane hain! Total bhi wo nahi jo tay hua tha: kaagaz par ₹1,70,000, screen par ₹2,09,000. Unke naam par click karun to plates, extras aur dono payments sahi likhe hain.
>
> Aur do sabse purani weddings, Tiwari aur Siddiqui, total ₹0 aur balance ₹0 dikhati hain. Main Mrs. Tiwari se kehne hi wali thi ki sab chukta hai. Unhone ₹1,15,000 me se ₹40,000 diye hain. Mishra, Verma aur Gupta sahi hain.

**Pata lagao kyun, aur theek karo.**

Kaise chalna chahiye:

| Request | Jawab |
|---|---|
| `GET /api/ledger` | `200` aur list, date ke order me, phir `no` ke: `[{"no": 104, "family": "Khan", "date": "2026-12-12", "total": 170000, "paid": 80000, "balance": 90000}, …]` |
| `GET /api/bookings/104` | `200` aur booking, apne `payments` ke saath |
| `POST /api/bookings/104/payments`, body `{"rupees": 20000, "on": "2026-12-01"}` | `201` aur is booking ki ledger wali line, naya payment jodkar |

- `total` hai plates guna rate, plus saare extras, minus discount. `balance` hai `total` minus jo bhi mila.
- Har booking ledger me hai, wo bhi jiske extras, payments ya discount nahi. Teeno rakam hamesha numbers hain.
- `rupees` 1 se shuru hone wala poora number hai, aur `on` zaroori hai, warna `400`. Booking jo hai hi nahi: `404`. Dono ke saath `{"error": "..."}`.

Server `process.env.PORT` par sunta hai, database `process.env.MONGO_URL` par hai, aur `express` aur `mongodb` hain.
