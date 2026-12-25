## Samasya

Humein wo courses chahiye jinka completion rate poore app ke rate se strictly kam hai.

## Samasya samjho

Numbers ke 2 level hain: har course ka 1 rate, aur sab kuch ka 1 rate. Doosra wala **total completed / total enrolled** hai, isliye bada course chhote course se zyada ginti mein aata hai.

**Kyun ye example?** Courses ke size alag hain, isliye dikhta hai ki platform rate, 12 mein se 5, totals se aata hai.

> **Note:** 3 course rates ka seedha average ek alag number hai. Wo har course ko barabar weight deta hai.

## Hal tak pahuncho

Query ko naam wale steps mein todo:

1. `per_course`: har course ke enrolled aur completed. `COUNT(completed_on)` sirf non-NULL dates ginta hai.
2. `platform`: `per_course` ka sum. `enrolments` ko naye tareeke se padhne ke bajay hum wahi step dobara use karte hain.
3. 1 platform row ko cross join karo aur kamzor courses rakho.

Bina enrolment wala course `per_course` mein aata hi nahi, to list mein nahi aa sakta. Jise kisi ne complete nahi kiya wo rehta hai, `completed` = 0 ke saath.

2 fractions compare karne ke liye cross-multiply karo: `completed * total_enrolled < total_completed * enrolled`. Isme sirf integers hain, isliye jab course bilkul platform rate par ho tab rounding ki dikkat nahi hoti.

## Code likho

Pehla tab step ko dobara use karta hai. Doosra `SUM() OVER ()` se totals har row par rakhta hai.

[[code-tabs]]

## Jaancho aur seekho

Test karo: bina enrolment wala course, 0 completions wala course, bilkul platform rate par course, aur sirf 1 course (wo platform ke barabar hai, to koi row nahi).

**Time complexity:** `N` enrolments ko group karna `O(N log N)` hai; `C` courses ko jodna, join aur sort karna `O(C log C)` hai.

> **Note:** Round sirf dikhane ke liye karo. Filter aur sort exact values par karo.
