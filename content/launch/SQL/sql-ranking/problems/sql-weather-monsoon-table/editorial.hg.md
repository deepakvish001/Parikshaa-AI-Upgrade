## Samasya

**Har station ki monsoon baarish ka total nikalo aur stations ko unke district me place do.**

## Samasya samjho

Do steps hain: bahut saari daily rows se har station ka ek total banta hai, phir district ke andar un totals ki tulna hoti hai. Bina reading wala station bhi table me 0 ke saath aata hai.

> **Note:** "Har station" ka matlab hai ki shuruaat `stations` table se hogi.

## Hal tak pahuncho

**Kyun ye example?** Season ki rows ke saath May ki 300 mm wali ek reading padi hai. Date condition galat ho to wo station pehle place par pahunch jaata hai.

`LEFT JOIN` karo aur date condition `ON` me rakho. `WHERE` me rakhoge to wo stations hat jaayenge jinki saari readings season ke bahar hain. Kuch na ho to `SUM` NULL deta hai, isliye `COALESCE` lagao.

## Code likho

CTE me station par `GROUP BY` se totals banao. Phir har district me total descending par `RANK()` lagao. Doosra tab district me bade totals ginta hai.

[[code-tabs]]

## Jaancho aur seekho

Pehle sample me Ghat ka total 180 hai aur wo pehla hai; Fort aur Lake 90 ke saath doosra place share karte hain. May ki reading nahi judti.

**Time complexity:** `readings` ki primary key ke saath join aur grouping lagbhag `O(N log S)` hai; ranking sirf `S` station totals sort karti hai, `O(S log S)`.

> **Note:** Window functions `GROUP BY` ke baad chalte hain, isliye wo totals ko rank karte hain, daily rows ko nahi.

**Common mistakes:** date filter `WHERE` me rakhna; 0 ki jagah NULL chhodna; `DENSE_RANK`, jo pehle place par teen-way tie ke baad 3 deta hai jabki rule 4 kehta hai.

**Follow-up:** sirf district leaders chahiye to `district_place = 1` rakho, aur har joint leader bachta hai.
