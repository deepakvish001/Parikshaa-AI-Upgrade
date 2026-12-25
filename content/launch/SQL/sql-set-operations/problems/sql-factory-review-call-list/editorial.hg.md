## Samasya

**Open complaint wale suppliers ki list do, saath mein wo jinka February ya March 2028 mein khatam hone wala contract kisi ne renew nahi kiya.**

## Samasya samjho

Set ki bhasha mein list `A ∪ (B − C)` hai:

- A: open complaint wale suppliers.
- B: window mein khatam hone wale contracts.
- C: signed renewal wale contracts.

B aur C mein contract ids hain, kyunki ek renewal ek hi contract cover karta hai. Ghatane ke baad hi contracts ko suppliers mein badalte hain.

## Hal tak pahuncho

**Kyun ye example?** Ek supplier ki open complaint bhi hai aur renewed contract bhi. Use list mein rehna chahiye.

Agar hum ek chain mein `A UNION B EXCEPT C` likhein, to SQL ise `A UNION (B EXCEPT C)` nahi padhta. **SQLite compound operators ko left se right chalata hai, sabki priority same.** To wo `(A ∪ B) − C` nikalta hai, aur renewal complaint ko bhi hata deta hai.

> **Note:** SQLite compound query ke ek hisse par brackets lagane nahi deta. Us hisse ko ek CTE mein ya `FROM` wali subquery mein rakho.

## Code likho

Pehla CTE contract ids par `B − C` karta hai. Doosra complaint wale suppliers ko un contracts ke maalikon se `UNION` se jodta hai, taaki har ek ek hi baar aaye. Doosra tab yahi baat `EXISTS` aur `OR` se kehta hai.

[[code-tabs]]

## Jaancho aur seekho

Pehle sample mein `B − C` contract 11 hai (contract 12 renewed hai, 13 June mein khatam hota hai). A supplier 1 hai. Union suppliers 1 aur 2 hai.

**Time complexity:** har table ek baar scan hoti hai aur lists sort ya index hoti hain, lagbhag `O(n log n)`.

> **Note:** Standard SQL `INTERSECT` ko `UNION` aur `EXCEPT` se zyada priority deta hai, par SQLite nahi deta. Order par bharosa karne ke bajaye use saaf dikhao.
