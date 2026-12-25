## Samasya

**Un students ki list banao jo 10 baje ke baad teen ya zyada baar aaye.**

Pehle sample me Nisha chaar dates par late thi, isliye list me hai. Tanvi do baar late thi, wo nahi hai.

## Samasya samjho

Do filters hain, do alag cheezon par. "Late" **ek entry** ki baat hai. "3 ya zyada" **ek student ke group** ki baat hai.

> **Note:** `roll_no` par group karo. Naam repeat hote hain, aur do-do late entries wali do Priya ko milakar chaar wali ek Priya nahi banna chahiye.

## Hal tak pahuncho

Ek student lo jiski entries 22:00, 22:01 aur 23:00 par hain. **Kyun ye example?** Inme sirf do late hain, isliye wo list me nahi aati.

`WHERE` grouping se pehle time wali rows hata deta hai. `HAVING` grouping ke baad chhote groups hatata hai.

## Code likho

Clauses is order me likho: `WHERE`, `GROUP BY`, `HAVING`, `ORDER BY`. `'HH:MM'` text `>` se sahi compare hota hai. `student_name` par bhi group karte hain taaki use select kar sakein.

[[code-tabs]]

## Jaancho aur seekho

Sample par roll 14 ki chaar late rows hain aur roll 9 ki do. `HAVING` sirf roll 14 rakhta hai.

**Time complexity:** ek scan aur grouping ke liye sort, `O(n log n)`. `UNIQUE (roll_no, entry_date)` wala index rows ko pehle se roll ke order me rakhta hai.

**Common mistakes:** `WHERE` me `COUNT(*)` likhna (error), `>= 3` ki jagah `> 3`, 22:00 ko late ginna, aur naam par group karna.
