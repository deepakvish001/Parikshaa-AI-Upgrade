## Samasya

**Har aa chuki delivery ko us slab ka penalty rate do jisme uski deri aati hai.**

## Samasya samjho

- Deri calendar dino ki ginti hai, isliye month end aur leap year matter karte hain.
- Slab ke dono sire shamil hain.
- Aakhri khuli slab mein `max_days` NULL ho sakta hai.
- Jaldi, time par aur gap wali deliveries ko bhi 0 ke saath row chahiye.

## Hal tak pahuncho

Pehle `julianday()` se `days_late` nikalo, jo date ko din number banata hai. 2 numbers ghatao to beech ke din mil jaate hain.

Phir `slabs` se equality ke bajaye range par join karo: `days_late >= min_days` aur ya to upar limit nahi ya `days_late <= max_days`.

**Jab kuch values kisi range mein nahi aati, to range join ko `LEFT JOIN` chahiye.**

Sample 1 mein delivery 3 exactly 3 din late hai, pehli slab ke border par, isliye uska rate 2 hai.

**Kyun ye example?** Yeh check karta hai ki upar wala sira shamil hai.

> **Note:** `x BETWEEN a AND NULL` kabhi true nahi hota, isliye seedha `BETWEEN` khuli slab ko chupchaap gira deta hai.

## Code likho

Reference NULL limit ko `OR` se sambhalta hai. Doosra tab rate ko subquery aur `COALESCE` se dhoondhta hai.

[[code-tabs]]

## Jaancho aur seekho

0 din ki deri, border wala din, gap wala din, bahut lambi deri aur month end ke dono taraf ki dates test karo.

> **Note:** Overlap wali slabs ek delivery ki 2 rows bana dengi. Task vaada karta hai ki aisa nahi hai, par asli data mein check karo.

**Time complexity:** n deliveries aur s slabs par join `n·s` pairs tak check karta hai, chhoti slab table ke liye theek hai. Sorting `O(n log n)` leti hai.

**Common mistakes:** mahine ke din wale numbers ghatana, inner join lagana, aur `max_days` ko bahar rakhna.
