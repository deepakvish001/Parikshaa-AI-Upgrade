## Samasya

**Wo seasons batao jahan package theek ek saal pehle se mehenga hai.**

## Samasya samjho

Purana aur naya price alag rows mein hain. Isliye table 2 role nibhata hai: `n` naya season aur `o` purana.

> **Note:** Yahan "pichhla season" ka matlab `season_year - 1` hai, "jo aakhri row mil jaaye" nahi.

## Hal tak pahuncho

1. GOA ke paas 2025 aur 2026 hain. **Kyun ye example?** Seedhi jodi.
2. Sirf 2022 aur 2024 wala package. **Kyun ye example?** Rows padosi hain, par years nahi.
3. NULL price. **Kyun ye example?** Anjaan price se rise saabit nahi hota; NULL ke saath `>` kabhi true nahi hota.

**Join condition hi jodi ki poori definition hai:** wahi package, year minus 1. Bina partner wali rows inner join khud hata deta hai, isliye package ka pehla season kabhi nahi aata, aur break ke baad wala pehla season bhi nahi. Phir `WHERE` sirf asli rise rakhta hai; barabar ya kam fare filter ho jaata hai.

## Code likho

Join karo, rise wali rows filter karo, sort karo. Doosra tab `LAG` use karta hai, jise year ka extra check chahiye.

[[code-tabs]]

## Jaancho aur seekho

Pehle sample mein `n` = (GOA, 2026) ko `o` = (GOA, 2025) milta hai: 19500 > 18000, to rise 1500. KER filter mein fail hota hai aur LEH ko partner nahi milta.

> **Note:** Output par bharosa karne se pehle ek row haath se aur ek gap wala package check karo.

**Time complexity:** (`package_code`, `season_year`) wali primary key se har `n` rows apna partner `O(log n)` mein dhoondhti hai, to join `O(n log n)` hai.
