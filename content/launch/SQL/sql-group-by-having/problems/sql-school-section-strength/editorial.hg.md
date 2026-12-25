## Samasya

**Har class ke har section ke students gino, class aur section se sorted.**

Pehle sample me class 9 ke A me do students hain aur B me ek, isliye class 9 ki do rows aati hain.

## Samasya samjho

Sirf section ka letter group nahi batata, kyunki har class ka apna A hota hai. Group ek **pair** hai (class, section).

> **Note:** `section` NULL ho sakta hai. `GROUP BY` ek class ke saare NULL ko ek group me rakhta hai, aur office ko yahi chahiye.

## Hal tak pahuncho

Teen students lo: 9 A, 9 A aur 10 A. **Kyun ye example?** Sirf section par group karoge to 3 ka ek group banega, jabki sahi jawab 9 A me 2 aur 10 A me 1 hai.

Isliye dono columns par group karte hain. Students ginne ke liye `COUNT(*)` lagate hain, jo rows ginta hai. `COUNT(section)` NULL chhod deta hai aur bina section walon ko 0 batata hai.

## Code likho

`GROUP BY class, section` har pair ka ek group banata hai. `SELECT` ka har column ya to grouped hai ya aggregate. `ORDER BY` order pakka karta hai, aur SQLite ascending me NULL ko pehle rakhta hai.

[[code-tabs]]

## Jaancho aur seekho

Sample par pairs hain (9, A), (9, B), (10, C) aur (10, D), aur counts 2, 1, 2 aur 1.

**Time complexity:** `students` ka ek scan aur grouping ke liye sort, yaani `O(n log n)`. `(class, section)` par index ho to sort hat jata hai.

**Common mistakes:** sirf ek column par group karna, `COUNT(section)`, aur do students ka naam same hone par distinct naam ginna.
