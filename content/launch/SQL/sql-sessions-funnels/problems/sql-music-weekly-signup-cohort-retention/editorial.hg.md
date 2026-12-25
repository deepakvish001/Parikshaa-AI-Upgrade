## Samasya

**Har weekly signup cohort ke liye gino ki agle teen calendar hafton me se har ek me kitne listeners ne dobara play kiya.**

## Samasya samjho

Cohort ka size `listeners` se aata hai, `plays` se nahi. Jo listener kabhi wapas nahi aaya use bhi `signups` me ginna hai.

> **Note:** Week 1 agla calendar hafta hai, har insaan ke apne signup ke baad ke din 7 se 13 nahi.

## Hal tak pahuncho

Maano koi Saturday 6 March ko signup karta hai. **Kyun ye example?** Monday 8 March ka play sirf 2 din baad hai, phir bhi woh week 1 me hai. Isliye pehle har signup ko uske Monday par le jao, phir saare hafte usi Monday se naapo. SQLite me `strftime('%w', d)` Sunday ke liye 0 deta hai, to `(w + 6) % 7` Monday se beete din hain. Ye Monday aur Sunday dono par aur naye saal ke paar bhi chalta hai, jahan week numbers dobara shuru hote hain.

## Code likho

Monday + 7 se Monday + 28 ke beech ke plays ko `LEFT JOIN` karo, date ka test `ON` me rakho, `WHERE` me nahi. Har hafte ke liye `CASE` ke saath `DISTINCT` listener ids gino, kyunki ek insaan kai gaane baja sakta hai. Phir outer join zero chhod sakta hai, lekin koi signup kabhi nahi khota.

[[code-tabs]]

## Jaancho aur seekho

Monday signup, Sunday signup, hafte ke dono kinaron ke plays, bina kisi play wala cohort aur naya saal test karo. **Time complexity:** join aur grouping ke sorts, `P` plays ke liye lagbhag `O(P log P)`.
