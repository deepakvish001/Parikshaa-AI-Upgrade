## Samasya

**Race ki 2nd aur 3rd sabse tez rows lautao.**

Sample me bib 12 sabse tez hai, isliye jawab bib 8 aur phir bib 25 hai.

## Samasya samjho

Pehle sorted list chahiye, phir uska ek tukda: 1 row chhodo, 2 rows lo.

> **Note:** `LIMIT 2 OFFSET 1` pehle 1 row chhodta hai aur phir zyada se zyada 2 lautata hai. Iska matlab tabhi banta hai jab `ORDER BY` ek hi order tay kare.

## Hal tak pahuncho

Socho times 11000, 11000, 12000 hain, aur bibs 9, 4 aur 1.

**Kyun ye example?** Do winners ka time barabar hai. List banti hai bib 4, bib 9, bib 1, isliye 2nd row bib 9 hai. Sabse tez time hata doge to dono tied runners chale jaayenge, aur `bib_no` ke bina unka order tay nahi hota.

Isliye pehle `time_ms` par sort karo, phir `bib_no` par. Tie todne ke liye naam mat lo, kyunki sawaal bib number maangta hai aur naam repeat ho sakte hain.

## Code likho

Order karo, ek chhodo, do lo. Doosra tab wahi tukda chhoti form `LIMIT 1, 2` me likhta hai, jisme pehla number offset hai.

[[code-tabs]]

## Jaancho aur seekho

2 runners hon to 1 chhodne ke baad ek row bachti hai. 1 runner ho to kuch nahi bachta, aur khali result sahi hai.

**Time complexity:** ek scan aur `n` rows ka sort, `O(n log n)`.

**Aam galtiyan:** offset ke bina `LIMIT 2`, tie-break bhool jaana, aur ek row chhodne ki jagah best time ko filter kar dena.
