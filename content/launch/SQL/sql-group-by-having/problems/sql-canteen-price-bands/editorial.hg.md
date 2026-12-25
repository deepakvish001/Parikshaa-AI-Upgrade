## Samasya

**Har price band me menu item gino, band ke sabse saste aur sabse mehenge daam ke saath.**

Sample me chaar budget item hain, do regular aur ek premium.

## Samasya samjho

> **Note:** Group ke liye stored column zaroori nahi. Row se jo bhi value nikal sakte ho, us par group kar sakte ho.

- **Seema:** 30 budget hai, 80 regular.
- **NULL daam:** alag band, `'unpriced'`. Wo ab bhi ek item hai.
- **Order:** sabse bada band pehle, barabari par naam se.

## Hal tak pahuncho

Teen rows socho jinke daam 30, 31 aur NULL hain, aur haath se label lagao: budget, regular, unpriced.

**Kyun ye example?** Pehli do seema ke dono taraf hain, aur teesri daam ke kisi sawaal ka jawab hi nahi deti.

`CASE` yahi labelling karta hai. Wo `WHEN` lines upar se neeche jaanchta hai aur pehle sach par ruk jaata hai, isliye `price <= 30` ke baad agli line me sirf `price <= 80` chahiye.

> **Note:** `NULL <= 30` sach nahi hai, aur `NULL <= 80` bhi nahi. Apni `WHEN` na ho to NULL daam `ELSE` me gir jaata hai.

Har row par label lagte hi ye aam `GROUP BY` hai.

## Code likho

`CASE` ko `band` naam se likho, us par group karo, aur `COUNT(*)`, `MIN`, `MAX` jodo. Doosra tab pehle CTE me label nikalta hai, jo kuch logon ko padhne me aasaan lagta hai.

[[code-tabs]]

## Jaancho aur seekho

30, 31, 80 aur 81 test karo, 0 wala free item, aur poora unpriced menu: ek row, rows ki ginti, aur dono daam NULL.

**Time complexity:** ek scan aur grouping, zyada se zyada `O(n log n)`. Aakhri sort me zyada se zyada chaar rows hain.

**Aam galtiyan:** NULL wali line bhoolna; seema shamil hone par bhi `<` lagana; `COUNT(price)`, jo unpriced band ke liye 0 batata hai.
