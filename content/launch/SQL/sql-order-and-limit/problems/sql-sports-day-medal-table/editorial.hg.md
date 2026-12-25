## Samasya

**Har house ko uske medals ke saath dikhao: rank gold se, phir silver, phir bronze, phir naam.**

## Samasya samjho

Yeh chaar rules wala ek sort hai. Koi row hatti nahi aur kuch jodna nahi padta.

> **Note:** Medal table total se nahi banti. Ek gold kitne bhi silver se upar rank karta hai.

Pehle teen rules bade se chhote jaate hain. Aakhri rule, house ka naam, chhote se bade jaata hai. Isliye direction har column ke liye alag deni padti hai.

## Hal tak pahuncho

Do houses se shuru karo jinke 3 gold hain: Blue ke 4 silver aur Red ke 2. **Kyun ye example?** Gold inhe alag nahi kar sakta, to doosra rule lagana padta hai.

`ORDER BY` apne column left se right padhta hai. Agla column woh tabhi dekhta hai jab pehle wale saare barabar hon.

Aam galti hai `ORDER BY gold, silver, bronze DESC`. Yahan `DESC` sirf `bronze` ka hai, aur `gold` ab bhi ascending hai, to sabse kamzor house upar aa jaata hai. Jis column ko `DESC` chahiye, har ek ke baad likho.

Aakhri rule tab kaam aata hai jab teeno count barabar hon. Uske bina un houses ka order pakka nahi.

## Code likho

Chaaron column chuno aur chaar sort keys do, teen descending aur ek ascending.

[[code-tabs]]

## Jaancho aur seekho

Sample par Blue (3, 4) Red (3, 2) se pehle aata hai, phir Green aur Yellow.

**Time complexity:** `n` rows ka ek scan, phir `O(n log n)` ka sort. School mein kuch hi houses hote hain, to yeh turant hota hai.

**Common mistakes:** poori list ke liye ek hi `DESC`, total se sort karna, ya silver aur bronze ke rules bhool jaana.
