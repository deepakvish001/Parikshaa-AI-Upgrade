## Samasya

**Abhi ICU mein jo patients hain unke pending lab tests dikhao, aur jiska kuch pending nahi uske liye `none` likho.**

## Samasya samjho

Do tables hain aur dono ka kaam alag hai. `inpatients` log chunta hai. `lab_tests` sirf unki details jodta hai.

> **Note:** `LEFT JOIN` mein `ON` wali condition kabhi left row nahi hataati. `WHERE` wali condition hata sakti hai.

## Hal tak pahuncho

1. Ek patient jiska koi test nahi. **Kyun ye example?** Join ko kuch nahi milta, phir bhi patient rehna chahiye.
2. Ek patient jiske saare results aa gaye. **Kyun ye example?** Rows hain, par koi pending nahi. Yahi `ON` aur `WHERE` ka farq dikhata hai.
3. Ek discharged ICU patient. **Kyun ye example?** Ye patient hatna chahiye, isliye ye condition left rows hata sake.

Isliye "pending" `ON` mein jaata hai, aur "abhi ICU mein" `WHERE` mein. Bina match wale patient ka `test_name` NULL hota hai, jise `COALESCE` se `none` bana dete hain.

## Code likho

Pehli query ek hi join mein kaam karti hai. Doosri pehle har table ko CTE mein filter karti hai, jisse ye galti likhna mushkil ho jaata hai.

[[code-tabs]]

## Jaancho aur seekho

Sample mein Sana ka koi test match nahi hota, to use ek `none` row milti hai. Ravi ki Sugar row `ON` condition mein fail hoti hai, baaki do rows rehti hain. Uma `WHERE` mein fail hoti hai.

Samay patients ka scan, har patient ke tests ka index lookup aur output ka sort hai, lagbhag `O((P + T) log(P + T))`.

**Aam galtiyan:** `result_on IS NULL` ko `WHERE` mein rakhna; `discharged_on IS NULL` ko `ON` mein rakhna; `test_id` se sort karna jaise ids tests ka kram batati hon.
