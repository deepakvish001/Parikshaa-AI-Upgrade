## Samasya

**Aise product pairs dhoondho jo ek supplier ke rukne par dono atak jaayein, aur aise suppliers gino.**

## Samasya samjho

- Sirf khule offers ginte hain: `ended_on IS NULL`.
- Same supplier ke 2 offers bhi 1 hi source hain.
- Common supplier ke liye common part zaroori nahi.
- Har pair ek baar aata hai, chhoti id pehle.

## Hal tak pahuncho

3 chhote steps mein kaam karo.

1. `sole`: khule offers ko part par group karo aur `COUNT(DISTINCT supplier_id) = 1` wale parts rakho.
2. `depends`: `bom` ko `sole` se join karo aur distinct (product, supplier) rows rakho. Yeh ek nayi many-to-many list hai.
3. `depends` ko supplier par khud se join karo, `x.product_id < y.product_id` ke saath, phir pair ke hisaab se gino.

**2 products ko supplier par join karo, part par nahi.**

Sample 1 mein part 10 ka sirf supplier 501 hai, aur products 1 aur 2 dono ise use karte hain, to 1 pair banta hai.

**Kyun ye example?** Part 11 ke 2 suppliers hain, isliye unme se ek ka jaana count nahi hota.

> **Note:** `depends` mein `DISTINCT` na ho to ek supplier ke 2 parts wala product us supplier ko 2 baar ginta hai.

## Code likho

Doosra tab beech wali table chhod deta hai: offers aur `bom` ko 2 baar join karta hai aur single source test ke liye `NOT EXISTS` lagata hai.

[[code-tabs]]

## Jaancho aur seekho

Aisa supplier test karo jo alag parts se 2 products tak pahunche, saath mein repeat offers, khatam offers aur repeat `bom` lines.

> **Note:** Many-to-many self join ke baad ginti mein hi numbers double hote hain. Pehle dono sides ko unique banao.

**Time complexity:** offers aur lines ko group karne mein sort lagta hai, `O(n log n)`. Self join har supplier aur dependent products ke pair ki ek row banata hai, to bahut common supplier lagbhag apne products ke square jitna kharcha karta hai.

**Common mistakes:** `part_id` par join karna, single source test mein `COUNT(*)` lagana, aur khatam offers ko ginna.
