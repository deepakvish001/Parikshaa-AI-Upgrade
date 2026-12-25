## Samasya

**Har booking entry ke baad batao ki us show ki kitni seat abhi khaali hai.**

## Samasya samjho

Number history par depend karta hai: **is show** ki ab tak ki saari booking, current entry ko milakar. `seats` negative ho to seat wapas aati hai, isliye khaali count badh bhi sakta hai.

> **Note:** Time order `booked_on` hai, phir `booking_id`. Akela id time nahi batata: late upload ka id bada aur date purani hoti hai.

## Hal tak pahuncho

**Kyun ye example?** Ek show me 116 seat khaali hain, phir booking 2 (6 seat) aur booking 3 (2 seat) ek hi date par aati hain. Log me 110 aur phir 108 dikhna chahiye, do baar 108 nahi.

Har booking ko uske show se join karo taaki `hall_seats` mile. Phir har show ka ek sum rakho jo ek-ek entry ke saath badhta hai, aur use hall size se ghata do. 

> **Note:** Sirf `ORDER BY booked_on` likhoge to default frame `RANGE` hota hai, jo same date wali har row ko gin leta hai. Unique pair se order karna aur `ROWS` likhna isse bachata hai.

## Code likho

Pehla tab window use karta hai. Dusra har entry ko usse pehle ya usi point tak ki entries se join karta hai, pair `(booked_on, booking_id)` compare karke.

[[code-tabs]]

## Jaancho aur seekho

Show 1 ki entries 4, 6, 2 aur -4 lo: sum 4, 10, 12, 8 banta hai, isliye khaali seat 116, 110, 108, 112. Dusre show ka sum alag shuru hota hai.

**Time complexity:** window wala version bookings ko ek baar sort karta hai, `O(N log N)`. Self-join lagbhag `O(N * K)` leta hai, jahan `K` ek show ki entries hain, isliye hit film par wo dheema padta hai.

Common galtiyan: `PARTITION BY` bhool jaana, id se order karna, aur default frame par bharosa. 
