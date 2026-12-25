## Samasya

**Har placed order ko uski total value wale slab mein daalo, phir har slab ke orders aur fees gino.**

## Samasya samjho

Slab order par depend karta hai, line par nahi. Isliye range join se **pehle** lines ko har order ka 1 total banana padega.

- Neeche wali limit shaamil hai aur upar wali nahi.
- NULL `max_value` sabse upar wala khula slab hai.
- Har slab dikhna chahiye, khaali wala bhi.

## Hal tak pahuncho

Ek order lo jiski lines 300 aur 300 ki hain, aur slabs 0 se 500 aur 500 se 2000. Line by line dekho to dono lines pehle slab mein girti hain. Asli total, 600, doosre slab ka hai.

**Kyun ye example?** Yeh dikhata hai ki jaldi join karne se slab galat hota hai aur 1 order dobara gina jaata hai.

**Pehle woh row banao jise match karna hai, phir range join karo.**

Exactly 500 ka total sirf 1 slab mein jaana chahiye. `BETWEEN` dono sire leta hai, to 2 slab chun lega.

> **Note:** Half-open ranges, `>=` aur `<`, se padosi slabs ek number safely share karte hain.

## Code likho

Reference `order_totals` banata hai, phir slabs se `LEFT JOIN` karta hai. Doosra tab subquery se ginta hai.

[[code-tabs]]

## Jaancho aur seekho

`COUNT(t.order_id)` khaali slab par 0 deta hai, kyunki woh NULL chhodta hai. `COUNT(*)` 1 de deta.

> **Note:** `max_value` NULL ho to `t.total < s.max_value` unknown hota hai, isliye pehle NULL check karo.

**Time complexity:** total banana grouping ke saath ek pass hai. Range join har slab ko uske zone ke orders se check karta hai, bina helpful index ke ek zone ke `S` slabs ke liye lagbhag `O(S × n)`.

**Common mistakes:** single lines match karna, `BETWEEN` lagana, khula slab bhoolna, aur inner join jo khaali slabs chhupa deta hai.
