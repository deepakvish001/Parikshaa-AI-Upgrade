**`index.html` ko theek karo.** Page par do forms hain: **Check status** aur lamba application. Har label, hint, `id`, value aur button ka text waisa hi rakho. Clerk ki shikayatein:

1. **Send application** par kuch nahi hota.
2. Browser khaali application jaane deta hai. Wo use roke aur pehle khaali field par jaaye.
3. **School code** `DWD-118` ko rokta hai. Sahi code: 3 capital letters, ek hyphen, 3 digits, aur kuch nahi.
4. Student **At home** aur **In a hostel** saath chun sakta hai, ya jawab hi na de. Theek ek jawab chahiye, aur pehle se kuch chuna na ho. Wo `stay` naam se pahunche: `home`, `hostel` ya `relatives`.
5. **Phone number** kabhi nahi pahunchta.
6. **Scheme** kabhi nahi pahunchti. Students use dekhen, par badal na saken.
7. Screen reader **Family income in a year** ke neeche ki do me se ek hi line padhta hai. Field me dono `id` likhi hon.

**Check status** sahi hai: khaali field par office apne shabdon me jawab deta hai.

`office.js` pahunchi hui har value **On the clerk's desk** ke neeche likhta hai.

**Example.** Sahi application se desk par chhah lines aati hain, kisi bhi order me: `student: Rekha Hiremath`, `school: DWD-118`, `stay: hostel`, `income: 96000`, `scheme: Savitri 2027`, `phone: 9448012760`.
