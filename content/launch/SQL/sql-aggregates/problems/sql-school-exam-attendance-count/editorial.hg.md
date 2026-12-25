## Samasya

**Gino ki sheet par kitne students hain, kitno ne exam likha aur kitne absent the.**

Sample me paanch students hain, teen ke marks hain aur do ke nahi, isliye jawab 5, 3, 2 hai.

## Samasya samjho

Aggregate function bahut si rows padh kar ek value deta hai. Grouping ke bina poori table ek row ban jaati hai.

> **Note:** `COUNT(*)` rows ginta hai. `COUNT(marks)` sirf wo rows ginta hai jahan `marks` NULL nahi hai.

0 ek asli value hai, isliye wo student aaya tha. Sirf NULL ka matlab absent hai. Naam repeat ho sakte hain, isliye rows gino, naam nahi.

## Hal tak pahuncho

Teen students lo jinke marks 0, 50 aur NULL hain.

**Kyun ye example?** Ye zero aur gayab value ko alag karta hai. Teen enrolled hain, do aaye aur ek absent tha.

`COUNT(*)` 3 deta hai. `COUNT(marks)` 2 deta hai, kyunki wo NULL chhodta hai par 0 rakhta hai. Farak, 1, absent ki ginti hai. Aur kuch nahi chahiye: `WHERE` bhi nahi, kyunki filter wo rows hata dega jinhe `enrolled` ko ginna hai.

## Code likho

Pehla tab dono counts ko ghatata hai. Doosra test `marks IS NULL` ko jodta hai, jo absent student ke liye 1 aur baaki ke liye 0 hai. Zero rows par `SUM` NULL hota hai, isliye use `COALESCE` me lapeta hai.

[[code-tabs]]

## Jaancho aur seekho

Khali sheet par `COUNT` 0 deta hai, NULL nahi, isliye pehli query ko kuch extra nahi chahiye. Sab absent hon to `appeared` 0 hai.

**Time complexity:** `n` rows ka ek scan, `O(n)`.

**Aam galtiyan:** `appeared` ke liye `COUNT(*)` lagana; 0 ko absent maanna; naam ya marks par `DISTINCT` lagana.

**Tay karo ki COUNT kya dekhe, tab wo wahi jawab dega jo aap poochh rahe ho.**
