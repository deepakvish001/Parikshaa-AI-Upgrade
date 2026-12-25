## Samasya

**Wo members dhundho jinke 2026 me kam se kam teen non-textbook loans hain.**

Pehle sample me sirf member 7 qualify karta hai. Member 3 ka ek loan 2025 ka hai, aur member 5 ki teeno kitabein textbook hain.

## Samasya samjho

Conditions ko is hisaab se baanto ki wo kiski baat karti hain. Date aur category **ek loan** batati hain. "3 ya zyada" **member ke saare loans** ki baat hai.

> **Note:** `WHERE` grouping se pehle chalta hai, `HAVING` uske baad. Jo row `WHERE` ne hata di wo kabhi gini nahi jati.

## Hal tak pahuncho

Ek member lo jiske do novels aur do textbooks hain. **Kyun ye example?** Textbooks pehle gin liye to uske 4 ho jate hain aur galti se badge mil jata hai. Pehle textbooks hatao to 2 bachte hain.

Isliye category ka test `WHERE` me hona chahiye. `HAVING` me SQLite `category` ko group ki bas ek row par check karta.

## Code likho

`BETWEEN` dono ends shamil karta hai, aur "1 January se 31 December tak" ka matlab yahi hai. `WHERE` ke baad `member_id` par group karo aur `COUNT(*) >= 3` wale groups rakho.

[[code-tabs]]

## Jaancho aur seekho

Sample par `WHERE` ke baad member 7 ki teen rows aur member 3 ki do rows bachti hain. `HAVING` member 7 rakhta hai.

**Time complexity:** ek scan aur grouping ke liye sort, `O(n log n)`. `issued_on` par index ho to database sirf 2026 ke loans padhta hai.

**Common mistakes:** upar ki date na lagana, ends par `>` aur `<` lagana, aur category ko `HAVING` me test karna.
