## Samasya

**Har ride ko us har ride ke saath jodo jo uske baad sach mein pakdi ja sake.**

## Samasya samjho

Ek table, 2 role: `a` pehli ride, `b` doosri. Jodi ko common shehar, start par wapsi nahi, aur range ke andar wait chahiye.

> **Note:** `strftime('%s', ...)` text deta hai. Ghataane se pehle INTEGER mein cast karo, taaki irada saaf rahe.

## Hal tak pahuncho

1. 60 minutes ka wait. **Kyun ye example?** Normal case.
2. 23:00 par pahuncho, agle din 00:30 par niklo. **Kyun ye example?** Clock time negative number deta hai; poora timestamp 90 deta hai.
3. Pune se Goa aur Goa se wapas Pune. **Kyun ye example?** Shehar match aur time fit, phir bhi kahin nahi pahunchte.

**Shehar par join karo, phir time ko poore timestamps par parkho.** NULL arrival se wait NULL banta hai, to wo row khud hat jaati hai. Doosri ride ke arrival par filter mat lagao: wait mein uska koi role nahi, aur anjaan arrival wali ride phir bhi pakdi ja sakti hai.

## Code likho

Doosra tab arrival ko 45 aur 240 minutes aage karke text compare karta hai, jo isliye chalta hai ki ye format time ki tarah sort hota hai.

[[code-tabs]]

## Jaancho aur seekho

Pehle sample mein leg 1 12:00 par Goa pahunchti hai; range mein sirf 13:00 wali ride aati hai.

**Time complexity:** join common shehar wali rides compare karta hai: worst case `O(n^2)`, `c` shehar aur barabar spread ho to lagbhag `O(n^2 / c)`. (`from_city`, `depart_at`) par index doosre tareeke ko seedha time window tak le jaata hai.
