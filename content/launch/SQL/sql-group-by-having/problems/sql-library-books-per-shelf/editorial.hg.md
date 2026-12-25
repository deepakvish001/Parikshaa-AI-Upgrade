## Samasya

**Har shelf ke liye copies aur alag titles gino.**

## Samasya samjho

"Har shelf ke liye" ka matlab hai `GROUP BY shelf`: ek hi shelf wali rows result ki ek row ban jaati hain, aur ginti us group ke andar hoti hai.

> **Note:** `GROUP BY` saari NULL values ko ek group maanta hai. Unhe nahi hataoge to bina shelf wali ek row aa jayegi.

## Hal tak pahuncho

Shelf M1 lo jisme ek workbook ki do copies aur ek atlas hai, saath me bina shelf wali ek copy.

**Kyun ye example?** Ye copies aur titles ko alag karta hai aur ek NULL group ghusane ki koshish bhi karta hai.

M1 par 3 copies hain lekin titles sirf 2. `COUNT(*)` 3 deta hai, aur `COUNT(DISTINCT title)` 2. Bina shelf wali copy grouping se pehle hatni chahiye, to ye `WHERE` ka kaam hai.

## Code likho

Query ko us order me padho jisme wo chalti hai: `FROM` table, `WHERE` NULL shelves hataata hai, `GROUP BY` groups banata hai, `SELECT` har group ko ginta hai, aur `ORDER BY` result sort karta hai. Doosra tab grouping ke baad `HAVING` se NULL group hataata hai; chalta hai, lekin pehle filter karna kam kaam hai.

[[code-tabs]]

## Jaancho aur seekho

Sample par result A1 ke saath 3, B2 ke saath 2 aur C1 ke saath 1 hai. Kuch bhi shelf par na ho to koi group nahi, yaani ek bhi row nahi.

**Time complexity:** ek scan, phir groups banane ke liye shelf par sort, `O(n log n)`. `shelf` par index ho to rows pehle se order me milengi.

**Aam galtiyan:** NULL group chhod dena; bina `DISTINCT` ke `COUNT(title)`; `ORDER BY` likhne ke bajay `GROUP BY` ki sorting par bharosa karna.
