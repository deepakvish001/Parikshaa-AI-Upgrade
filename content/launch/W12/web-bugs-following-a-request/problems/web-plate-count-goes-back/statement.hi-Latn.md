> **Meera, bookings, Annapurna Caterers, Lucknow se**
>
> Mishra family ka 11:15 par phone aaya: 21 November ki shaadi me 350 plates, 300 nahi. Maine 350 likha, **Save plates** dabaya, aur page ne kaha "Saved: 350 plates". Lunch ke baad page dobara khola: 300. Teen baar kiya. Main waqt par na dekhoon to kitchen 300 ka hi samaan le aati hai. Farhan cancel ke baare me yahi kehta hai: kal usne Khan ki engagement cancel ki, aur aaj wo phir "booked" hai. Jo advance main jodti hoon wo rehta hai, aur error kabhi nahi dikhta.

**Pata lagao kyun, aur theek karo.**

Kaise chalna chahiye:

| Request | Jawab |
|---|---|
| `GET /api/bookings` | `200` aur saari bookings, sabse paas ki date pehle |
| `GET /api/bookings/2` | `200` aur booking `{"id": 2, "family": "Mishra", "event": "Wedding", "date": "2026-11-21", "hall": "Gomti Lawns", "plates": 300, "rate": 650, "advance": 50000, "status": "booked"}` |
| `PATCH /api/bookings/2`, body `{"plates": 350}` | `200` aur `{"id": 2, "plates": 350}` |
| `POST /api/bookings/2/advance`, body `{"rupees": 10000}` | `200` aur `{"id": 2, "advance": 60000}`, naya jod |
| `POST /api/bookings/1/cancel` | `200` aur `{"id": 1, "status": "cancelled"}` |

- Jawab aa gaya to badlaav save ho chuka hai: agla `GET` use dikhata hai, server ke restart ke baad bhi.
- Sirf wahi field badalti hai jo badli gayi. Baaki booking waisi hi rehti hai.
- Plates 1 se 2000 tak ka poora number hai, warna `400`.
- Aisa number jo kisi booking ka nahi: `404`, in sab address par.
- Har mana karne ka jawab `{"error": "..."}` hai, aur kuch save nahi hota.

Server `process.env.PORT` par sunta hai aur `express` use karta hai.
