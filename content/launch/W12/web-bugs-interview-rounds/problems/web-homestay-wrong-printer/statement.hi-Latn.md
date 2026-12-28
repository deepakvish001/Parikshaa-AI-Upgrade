Gowri Hegde Sakleshpur me homestay chalati hain. Wo likhti hain:

> "Mere bete ne naya slip printer lagaya, aur ab guests mujhse jhagadte hain. Suresh Iyer 3 aur 4 October ko soye aur 5 ki subah gaye. Slip me **teen** raatein hain: Rs 5,040. Unhe Rs 3,240 dene the! Usi weekend Fernandes family ki slip sahi thi. Ye printer jab mann kare ek raat jod deta hai."

## App kaise chalni chahiye

- Guest `in` se `out` tak har raat ka paisa deta hai. Aakhri din 11:00 ke **baad** jaane par ek raat aur lagti hai; theek 11:00 late nahi hai.
- Usi din aana aur jaana ek raat ka paisa hai, time kuch bhi ho.
- `GET /api/stays/:id/bill` me `nights`, unki `dates`, `leftAt` aur `toPay` aate hain. `GET /api/stays/:id/slip` wahi bill text me hai.
- `GET /api/calendar/2026-10` me har room ki `taken` raatein hain, `GET /api/income/2026-10` us mahine ki `nights` aur unka rent, `amount`. Raat apni shaam wali date ki hoti hai.
- `POST /api/stays/:id/checkout`, `{"out": "2026-11-08", "leftAt": "10:15"}` ke saath, bill deta hai; galat time par `400`, jo guest ja chuka us par `409`. Time waisa hi dikhta hai jaisa desk ne likha.

`stays.json` aur page ka CSS fixed hain. Server `process.env.PORT` par sunta hai.

**Wajah dhundho aur use theek karo; baaki har jawab waisa hi rehna chahiye.**
