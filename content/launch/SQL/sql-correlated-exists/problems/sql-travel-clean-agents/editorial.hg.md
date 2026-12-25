## Samasya

Aise agents dhoondo jinki kam se kam ek confirmed booking hai aur **koi** confirmed booking paise me short nahi.

## Samasya samjho

Test har booking par hai, poore agent par nahi. Payments hisson me aate hain, refund negative hota hai, aur sirf cleared paisa ginta hai. Cancelled bookings dono check se bahar hain.

## Hal tak pahuncho

"Har booking paid hai" ban jaata hai "koi booking unpaid nahi", yaani `NOT EXISTS`. Uske andar correlated scalar subquery usi ek booking ke cleared payments ka sum nikalti hai.

Do jaal hain. Pehla, bina rows ka `SUM` NULL hota hai, 0 nahi. `price > NULL` unknown hai, to unpaid booking nikal jaayegi. `COALESCE` ise theek karta hai. Doosra, khaali list par "for all" sach hota hai: bina booking wale agent ki koi short booking nahi. Isliye `EXISTS` bhi lagate hain.

**Kyun ye example?** Naveen ne ek booking poori li, lekin dusri me 1500 kam hai, to ek failure use hatane ke liye kaafi hai.

> **Note:** Total collected ko total price se compare karoge to zyada paid booking unpaid booking ko dhak degi.

## Code likho

[[code-tabs]]

## Jaancho aur seekho

Bina payment, pending cheque, refund, sirf cancelled bookings aur 1 rupee ki kami test karo.

**Time complexity:** `bookings(agent_id)` aur `payments(booking_id)` par index ho to har check chhota lookup ban jaata hai. Index na ho to har subquery table scan karti hai. Grouped version ek baar join karke group karta hai, lagbhag O(n log n).

**For all, saath me kam se kam ek: dono likho.**
