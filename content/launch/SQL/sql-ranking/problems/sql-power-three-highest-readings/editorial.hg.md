## Samasya

**Har wo meter dhoondo jiski October reading teen sabse badi distinct values me hai.**

## Samasya samjho

Limit values par hai, meters par nahi. Agar aath gharon ne top value use ki, to aathon level 1 hain, aur uske baad bhi do values aati hain.

> **Note:** Shuru me hi poochho "top three kya?". Teen rows, teen positions aur teen alag values, teen alag sawaal hain.

## Hal tak pahuncho

**Kyun ye example?** Do ghar teesri value 390 share karte hain. Rows par `LIMIT 3` lagao to inme se ek bina wajah hat jaayega.

Hume aisa number chahiye jo har baar value badalne par ek badhe, bina gap ke. Wahi `DENSE_RANK` hai. `RANK` tie ke baad koodta hai: top par do ghar hon to agli value ko 3 milta hai, aur asli teesri value kho jaati hai.

## Code likho

Reading wali October rows rakho, units descending par rank do, phir level 3 tak rakho aur consumer join karo. Filter CTE ke andar hona chahiye, warna doosre months levels gher lete hain. Doosra tab pehle teen distinct values chunta hai aur ginta hai unme se kitni badi hain.

[[code-tabs]]

## Jaancho aur seekho

Pehle sample me 610 level 1 hai, 455 level 2 hai aur 390 wale dono ghar level 3 hain. September ki 200 reading ka koi role nahi.

**Time complexity:** `bills` ka ek scan, October readings ka sort, `O(N log N)`, aur har listed meter ke liye primary-key lookup.

> **Note:** Zero reading bhi asli value hai aur October shaant ho to top three me aa sakti hai.

**Common mistakes:** `DENSE_RANK` ki jagah `RANK`; sab months rank karke baad me filter karna; subquery me bina `DISTINCT` ke `LIMIT 3`, jo repeat values deta hai aur levels kam reh jaate hain.
