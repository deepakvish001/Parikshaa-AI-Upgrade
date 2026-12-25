## Samasya

**Poore test ko ek row me batao: kitne students, kitne appear hue, sabse zyada, sabse kam, average aur alag scores ki ginti.**

## Samasya samjho

Na grouping hai, na filter. Pech ye hai ki columns alag-alag cheezein ginte hain.

> **Note:** Sirf aggregates wali query theek ek row deti hai, chahe table khali ho.

## Hal tak pahuncho

Marks 80, 80, 0 aur NULL socho.

**Kyun ye example?** Isme ek repeat hua score, ek sachcha zero aur ek absent student hai, yahi teen jagah hain jahan ginti alag hoti hai.

Students 4 hain. Appear sirf 3 hue, to `appeared` aata hai `COUNT(marks)` se. Sabse kam marks 0 hain, NULL nahi, kyunki `MIN` NULL ko chhod deta hai. Average 160 / 3 hai, jo round hokar 53.3 banta hai. Alag scores 80 aur 0 hain, to aakhri column 2 hai.

## Code likho

Har column ek function hai: `COUNT(*)`, `COUNT(marks)`, `MAX`, `MIN`, `ROUND` ke andar `AVG`, aur `COUNT(DISTINCT marks)`. Ye saath-saath baith sakte hain kyunki har ek unhi rows ko padhta hai.

[[code-tabs]]

## Jaancho aur seekho

Sample me 4 students ka sum 312 hai, to average 78.0. Sab absent hon to `students` phir bhi class size hai, `appeared` aur `different_marks` 0 hain, aur baaki teen NULL.

**Time complexity:** ek scan `O(n)` hai; `COUNT(DISTINCT marks)` dekhi hui values ko ek temporary index me rakhta hai, to worst case `O(n log n)`.

**Aam galtiyan:** `appeared` ke liye `COUNT(*)`; `DISTINCT` bhool jaana; do integers ko divide karna, jo chupchaap decimals kaat deta hai.
