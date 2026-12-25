## Samasya

**Har active rider ke liye aaj ki delivered ginti aur cash dikhao, aur jinhone kuch deliver nahi kiya unke liye zero.**

## Samasya samjho

Kaun dikhega yeh `riders` tay karta hai. `deliveries` sirf numbers deta hai. Isliye hum `riders` se shuru karke `LEFT JOIN` lagate hain.

## Hal tak pahuncho

**Main idea: optional table ki conditions `ON` mein jaati hain; jis table ko rakhna hi hai uski conditions `WHERE` mein.**

Ek chhota case: rider ne kal deliver kiya, aaj kuch nahi. **Kyun ye example?** Date `ON` mein ho to kal ki row match hi nahi hoti, aur rider NULLs ke saath bana rehta hai. Date `WHERE` mein ho to joined row phenk di jaati hai aur rider gayab ho jaata hai. `OR d.delivery_id IS NULL` jodne se bhi kaam nahi banta, kyunki is rider ki ek row match hui thi.

`is_active` ka test ulta case hai. `ON` mein woh kisi ko nahi hataata.

> **Note:** `COUNT(d.delivery_id)` khaali rider ki NULL row ko skip karta hai. Koi value na ho to `SUM` NULL deta hai, isliye `COALESCE` lagao.

## Code likho

Rider, status aur date par join karo, active riders filter karo, rider se group karke sort karo. `cash_amount` nahi, id gino, kyunki prepaid drop mein amount nahi hota. Doosra tab har number ke liye ek subquery use karta hai.

[[code-tabs]]

## Jaancho aur seekho

Sample mein Ajay ke 2 drops aur 750 rupees hain. Babita ka 1 drop aur 200. Chetan ki koi row hi nahi, to woh 0 aur 0 dikhata hai.

**Time complexity:** `R` riders ko `D` deliveries se index ke through join karna lagbhag `O((R + D) log D)` hai, aur sort ka `O(R log R)`.

> **Note:** Har filter se poocho: isse riders hatne chahiye, ya sirf matches?

**Common mistakes:** date ya status `WHERE` mein, active ka test `ON` mein, aur `cash_amount` ko drops maan ke ginna.
