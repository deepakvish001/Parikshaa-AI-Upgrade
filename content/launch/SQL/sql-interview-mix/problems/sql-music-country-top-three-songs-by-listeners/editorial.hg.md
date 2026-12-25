## Samasya

**Har country ke liye distinct listeners ke top teen dense ranks wale songs batao, skips chhod kar.**

## Samasya samjho

Yahan insaan gine jaate hain, plays nahi. Ek fan repeat par chalaye to bhi 1 hi judta hai. Country listener ki hai, isliye `users` se aati hai.

> **Note:** Pehle grain tay karo: yahan har `(country, song_id)` ki ek row. Title koi key nahi hai.

## Hal tak pahuncho

Listener counts 9, 9, 7, 6, 4 lo. **Kyun ye example?** `DENSE_RANK` se ranks 1, 1, 2, 3, 4 bante hain, to chart mein chaar songs aate hain. `RANK` 1, 1, 3, 4, 5 deta hai aur 6 wala song gir jaata hai.

Pehle plays filter karo (`seconds >= 30` NULL ko bhi hata deta hai), har group mein `DISTINCT user_id` gino, country ke andar rank do, aur 3 tak ke ranks rakho.

## Code likho

Window ka result usi `SELECT` ke `WHERE` mein filter nahi hota, isliye ranking alag CTE mein hai. Titles aakhir mein join karo.

Final order mein `title` aur `song_id` sirf isliye hain ki same rank wale songs ka output stable rahe. Inhe ranking ke andar mat daalo, warna ties toot jayenge aur kam songs ek jagah share karenge. Ranking ka order aur dikhane ka order dimaag mein alag rakho.

[[code-tabs]]

## Jaancho aur seekho

Theek 30 seconds ka play, repeat listener, ek title wale do songs aur sirf skips wali country try karo (wo dikhti hi nahi). **Time complexity:** join, distinct count aur har country ka sort, `N` plays par lagbhag `O(N log N)`.
