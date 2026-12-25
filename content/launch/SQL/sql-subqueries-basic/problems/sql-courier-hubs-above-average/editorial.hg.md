## Samasya

**Woh hubs dhoondho jinke paas saare hubs ke average se zyada parcels hain.**

## Samasya samjho

Ginti ke do level hain: har hub ke parcels, aur phir compare karne ke liye ek average.

- Khaali hubs average ka hissa hain.
- Raaste wale parcels nahi.

## Hal tak pahuncho

**Average ek number hai, to use alag query se nikalo aur `HAVING` mein har group ko usse compare karo.**

3 hubs lo jinke paas 4, 2 aur 0 parcels hain. **Kyun ye example?** Sahi average 6 / 3 = 2 hai, to sirf pehla hub upar hai. Agar `parcels` mein maujood groups ka average lein to 6 / 2 = 3 milta hai, aur khaali hub chupchaap hisaab se gayab ho jaata hai.

Isliye `COUNT(hub_id)`, jo NULL chhod deta hai, ko `hubs` ki rows ki ginti se divide karo.

> **Note:** Fraction bachane ke liye `1.0` se multiply karo. Integer division use kaat deta hai, aur yeh aadat doosre comparisons mein galat jawab deti hai.

## Code likho

Pehla tab scalar subquery se groups filter karta hai. Doosra pehle `LEFT JOIN` se har hub ki ginti banata hai, zero samet, to wahan seedha `AVG` sahi hai.

[[code-tabs]]

## Jaancho aur seekho

Sample mein average 9 / 3 = 3 hai. Sirf Andheri, 5 ke saath, usse upar hai.

> **Note:** Pehle tab mein inner join safe hai kyunki 0 parcel wala hub average se upar ho hi nahi sakta. Average nikalne ke liye woh safe nahi hai.

**Time complexity:** average ke liye ek scan, `parcels` par ek join aur grouping, phir chhota sa sort: `P` parcels aur `H` hubs ho to lagbhag `O(P log H)`.
