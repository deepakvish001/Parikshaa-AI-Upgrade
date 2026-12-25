## Samasya

**3 sabse naye publication years likho, har ek sirf ek baar.**

Sample me jawab 2024, 2023, 2022 hai. Purana year 2019 do kitabon par hai aur list me nahi aata.

## Samasya samjho

Teen kadam: har year ek baar rakho, naya pehle sort karo, 3 rows ke baad kaat do.

> **Note:** `DISTINCT` ka kaam `LIMIT` se pehle hota hai. Isliye limit alag years ginti hai, kitabein nahi.

## Hal tak pahuncho

2025, 2025, 2021 aur 2018 ki kitabein lo.

**Kyun ye example?** `DISTINCT` ke bina 2025 teen me se do jagah le leta hai. Isme gaps bhi hain: sabse naye se zyada se zyada 2 kam wale years maangoge to sirf 2025 milega, jabki shelf par agle years 2021 aur 2018 hain.

`book_id` ka order bhi madad nahi karta: purani kitab aaj library me add ho sakti hai.

## Code likho

Distinct year chuno, ghatte kram me lagao aur 3 par limit karo. Doosra tab `GROUP BY` se har year ki ek row banata hai, ye tool aage aata hai.

[[code-tabs]]

## Jaancho aur seekho

Table me ek hi year ho to jawab ek row hai, aur koi kitab na ho to khali.

**Time complexity:** `n` kitabon ka ek scan, phir repeats hatana aur sort, `O(n log n)`. `published_year` par index ho to database jaldi ruk sakta hai.

**Aam galtiyan:** `DISTINCT` bhoolna, latest years ko pichhle teen calendar years samajhna, aur id par sort karna.
