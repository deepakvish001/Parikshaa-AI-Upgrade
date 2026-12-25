## Samasya

**Har tower ke overlap hote outage records ko jodkar spans ki ginti, kul minutes aur sabse lamba span batana hai.**

## Samasya samjho

Har row ki lambai jodne se shared minutes do baar gin jaate hain. Pehle intervals ka union banana padega.

> **Note:** Row naya span tabhi shuru karti hai jab woh **saari** pichhli rows ke end ke baad shuru ho, sirf pichhli ek ke baad nahi.

Bina end wali rows ignore hoti hain, chhooti rows jud jaati hain, aur shaant towers bhi dikhte hain.

## Hal tak pahuncho

**Kyun ye example?** Records 08:00-12:00, 08:30-09:00 aur 10:00-10:30 lijiye. Teesra doosre ke khatam hone ke baad shuru hota hai, phir bhi pehle ke andar hai.

Isliye `LAG(ended_at)` kaafi nahi. Start se sort karo aur saari pichhli rows ke end ka **running maximum** rakho, yaani ab tak ki pahunch. Current start us pahunch se bada ho to asli gap hai. Barabar ho to rows chhooti hain, isliye judti hain.

In gap flags ka running sum spans ko number deta hai. Tower aur span number par group karke starts ka `MIN` aur ends ka `MAX` lo, phir `towers` se `LEFT JOIN` karke har tower ka hisaab banao.

## Code likho

Window frame `1 PRECEDING` par khatam hota hai; current row shamil karte to koi start kabhi pahunch se bada nahi hota. Doosra tab woh starts aur ends dhoondhta hai jinhe koi aur row cover nahi karti.

[[code-tabs]]

## Jaancho aur seekho

Sample 1 ke T1 par 09:30 ke waqt pahunch 09:40 hai, isliye rows judti hain aur span 10:00 par khatam hota hai. 11:00 par pahunch 10:00 hai, to naya span shuru hota hai.

**Time complexity:** har tower ke andar sorting `O(N log N)` leti hai; uske baad sums aur grouping linear hain.
