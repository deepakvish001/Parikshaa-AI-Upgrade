## Samasya

**Aisi rows se jo kehti hain "itne students ne itne stars dabaye", har student ke hisaab se average rating nikalo.**

## Samasya samjho

Ek row ek vote nahi hai. Wo `votes` students ki jagah khadi hai, isliye use utna weight chahiye.

> **Note:** `AVG(stars)` rows ka average leta hai. Ek baar dabaye button ko wo nabbe baar dabaye button jaisa maanta hai.

## Hal tak pahuncho

Maano 9 students ne 1 star dabaya aur 1 student ne 5 stars.

**Kyun ye example?** Votes bahut uneven hain, isliye dono tarah ke average door-door ho jaate hain.

Rows ka seedha average 3 hai. Lekin 10 students ne 9 + 5 = 14 stars diye, yaani 1.4. To rule hai: `stars * votes` ka sum divided by `votes` ka sum.

NULL `stars` wali row ek dikkat hai. Uska product NULL hai aur `SUM` use chhod deta hai, lekin uske `votes` phir bhi neeche jud jaate. Aisi rows ko pehle `WHERE stars IS NOT NULL` se hatao.

## Code likho

1.0 se multiply karo taaki division me decimals rahein. Bina rows ka `SUM` NULL hota hai, isliye ginti ke liye `COALESCE` 0 deta hai. SQLite me zero se divide karne par NULL aata hai, jo task ko chahiye; doosra tab ye baat `NULLIF` se saaf-saaf kehta hai.

[[code-tabs]]

## Jaancho aur seekho

Pehle sample me 9 students ke 36 stars hain: 4.0. Khali table 0 aur NULL deti hai, aur wo table bhi jahan har button kho gaya ya har count zero hai.

**Time complexity:** ek scan, `O(n)`, extra space constant aur koi sorting nahi.

**Aam galtiyan:** seedha `AVG`; unknown stars ke votes ginna; integer division; jahan 0 chahiye wahan NULL lautana.
