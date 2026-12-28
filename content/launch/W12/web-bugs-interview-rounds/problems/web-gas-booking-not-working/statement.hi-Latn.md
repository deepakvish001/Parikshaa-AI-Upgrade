Dinesh Agrawal Hoshangabad me Annapurna Gas chalate hain. Aaj subah 7:10 par unhone aapko ek message bheja, phir beti ki shaadi ke liye phone band kar diya:

> "Booking not working pls fix"

Aap khud try karte ho: booking ho jaati hai. Iske alawa sirf `desk-log.txt` hai, kal ka app ka log aur Rekha ki likhi calls.

## App kaise chalni chahiye

- `POST /api/connection`, `{"consumerNo": "52134", "phone": "9826014520"}` ke saath, ghar dhundhta hai: `200`, ya `404` agar dono ek ghar ke nahi hain.
- `POST /api/bookings` wahi dono aur `cylinders` leta hai (`1` ya `2`, warna `400`): booking ke saath `201`, ek open ho to `409`. `POST /api/bookings/:id/cancel` wahi dono leta hai: `200`, kisi aur ki booking par `404`, open na ho to `409`.
- Pehla form jise pehchaanta hai, baaki dono bhi use pehchaante hain, jab wahi cheezein type ki hon.
- Consumer number apne digits se pehchaana jaata hai, bilkul waise hi: `0417` aur `417` do ghar hain. Do gharon ka phone ek ho sakta hai.
- Phone ke sirf aakhri das digit gine jaate hain. Space aur doosre nishaan dono me maayne nahi rakhte. Ek bhi na ho: `400`.

`.json` files, log aur page ka CSS fixed hain. Server `process.env.PORT` par sunta hai.

**Wajah dhundho aur use theek karo; baaki har jawab waisa hi rehna chahiye.**
