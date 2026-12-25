## Samasya

**Har finish ki ek row ko har house ki ek row me badlo, `gold`, `silver` aur `bronze` columns ke saath.**

Sample me Red 2 gold ke saath aage hai. Blue aur Green teeno medals me barabar hain, isliye naam se Blue pehle.

## Samasya samjho

> **Note:** Row ki values ko columns banana pivot kehlata hai. Row batati hai kaun sa medal; answer ko har medal ka column chahiye.

- **Answer ki rows:** har house, medal ho ya na ho.
- **Columns:** position 1, 2 aur 3.
- **NULL position:** medal nahi, par house ne hissa liya.

## Hal tak pahuncho

Ek house lo jiska ek winner aur ek disqualified runner hai. Use 1, 0, 0 dikhna chahiye.

**Kyun ye example?** Har medal column ko house ki saari rows dekhni hain aur sirf apni kism ginni hai. Disqualified row kisi se match nahi karti, aur sirf aisi rows wala house bhi dikhna chahiye.

Isliye `house` se group karo, aur har column ko apna `CASE` do. Gold ke liye `position = 1` wali row 1 ki hai, warna 0. `SUM` unhe jodta hai. NULL, 1 ke barabar nahi, to wo `ELSE` leta hai.

> **Note:** `WHERE position <= 3` saaf dikhta hai, par grouping se pehle poore house hata deta hai.

## Code likho

Teen milti julti expressions, ek `GROUP BY`, aur chaar hisson wala `ORDER BY`. Doosra tab bina `ELSE` ke `CASE` par `COUNT` lagata hai, jo wahi numbers deta hai.

[[code-tabs]]

## Jaancho aur seekho

Bina medal wala house (0, 0, 0), shared first place (dono ginte hain) aur ek gold wala house banaam kai silver wala (gold jeetta hai) check karo.

**Time complexity:** ek scan aur grouping, lagbhag `O(n log n)`; aakhri sort me har house ki ek row.

**Aam galtiyan:** `WHERE` me filter karna; `ELSE 0` ke bina `SUM`; total medals se rank karna; aakhri tie-break me naam bhoolna.
