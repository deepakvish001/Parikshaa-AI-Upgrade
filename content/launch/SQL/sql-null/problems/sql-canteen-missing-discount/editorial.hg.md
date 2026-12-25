## Samasya

**Har us order ki list do jiska discount ke baad final amount 50 rupaye ya zyada ho.**

Sample me order 1 80 deta hai aur order 3 70 deta hai. Samosa wale order me discount likha hi nahi, isliye woh pura 30 deta hai aur bahar rehta hai.

## Samasya samjho

NULL wala koi bhi hisaab NULL deta hai. Yani `60 - NULL` 60 nahi, anjaan hai. `WHERE` row tabhi rakhta hai jab jaanch sach ho, aur `NULL >= 50` sach nahi hai.

> **Note:** Gayab discount ek full-price order ko chupchaap hata deta hai. Koi error nahi aata, row bas chali jati hai.

## Hal tak pahuncho

Chaar order lo: discount diya hua, discount NULL, discount 0, aur final amount theek 50.

**Kyun ye example?** Ye "value nahi hai" ko "zero" se alag dikhata hai, aur jaanchta hai ki `>=` me 50 shamil hai.

Kahani kehti hai ki NULL matlab koi discount nahi, to `COALESCE(discount, 0)` yahi baat kehta hai: discount ho to wahi lo, warna 0.

## Code likho

Badalne ke baad ghatao, aur filter final amount par lagao, menu ke daam par nahi. Standard SQL me `WHERE` tab chalta hai jab `SELECT` ke naam bane hi nahi hote, isliye wahan expression dobara likho.

Doosra tab poore result ko badalta hai: ghatav NULL ho to jawab `price` hai.

[[code-tabs]]

## Jaancho aur seekho

Price ke barabar discount check karo: order 0 deta hai aur bahar rehta hai. 90 ka order jiska discount 90 ho, sirf menu ka daam zyada hone se list me nahi aana chahiye. Khali table par koi row nahi aati.

**Time complexity:** ek scan me har row ek baar jaanchi jati hai, `O(n)`. Primary key par sort karne me SQLite ko alag mehnat nahi lagti.
