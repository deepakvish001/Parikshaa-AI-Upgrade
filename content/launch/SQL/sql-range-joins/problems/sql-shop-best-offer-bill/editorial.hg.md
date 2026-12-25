## Samasya

**Har line ko uska best live offer do, phir har order ki lines jodo.**

## Samasya samjho

Ek line par 0, 1 ya kai offers fit ho sakte hain. Seedha join har fit offer ki 1 row deta hai, to line kitni baar gini jaayegi yeh badal jaata hai.

- Offers category **aur** date range se match hote hain.
- NULL `ends_on` wala offer abhi khula hai.
- Bina offer wali line 0 off ke saath rehni chahiye.

## Hal tak pahuncho

1000 ki ek line lo jis par 2 offers live hain, 10 aur 20 percent. Direct join 2 rows banata hai: gross 2000 aur discount 300 ho jaata hai. Sahi jawab 1000 aur 200 hai.

**Kyun ye example?** Yeh dono rules ek saath todta hai: line dobara ginti hai aur offers jud jaate hain.

**Matches ko har line ki 1 row mein wapas laao, phir order ke hisaab se sum karo.**

Yaani grouping ke 2 level hain: har line par `MAX(percent)`, phir har order par `SUM`. Best offer har line ke liye alag chunte hain. Ek order ki lines alag categories mein ho sakti hain aur alag percent paa sakti hain.

> **Note:** `line_id` se group karo, category ya amount se nahi, kyunki 2 ek jaisi lines phir bhi 2 lines hain.

## Code likho

Reference CTE mein `LEFT JOIN` aur `MAX` lagata hai. Doosra tab best offer subquery se chunta hai.

[[code-tabs]]

## Jaancho aur seekho

`starts_on` wale din, `ends_on` wale din aur 1 din baad ka order, aur bina end wala offer check karo.

> **Note:** Koi row na ho to `MAX` NULL deta hai, isliye `COALESCE` use 0 banata hai.

**Time complexity:** har line apni category ke offers check karti hai; `offers(category, starts_on)` par index ho to yeh chhota rehta hai. Dono groupings `O(n log n)` leti hain.

**Common mistakes:** joined rows ko sum karna, inner join lagana, khule offers kho dena, aur poore order ke liye 1 percent lena.
