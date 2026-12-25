## Samasya

**Nearest-rank rule se har station ka 90th percentile gust nikalo.**

## Samasya samjho

Percentile ki kai definitions hoti hain, isliye stem ne ek tay ki hai: sort karo, rank "0.9 guna `n`, upar round" lo, aur wahi value padho.

> **Note:** Percentile ka rule kabhi andaze se mat lo. Poochho kaun sa chahiye, kyunki chhote groups me alag rules alag jawab dete hain.

## Hal tak pahuncho

**Kyun ye example?** 10 readings par rank theek 9 hai, to sorted list me haath se gin sakte ho. Kovalam ki 9th value 52 hai.

Ab 7 readings lo. 0.9 × 7 hai 6.3, to rank 7 hua: sabse badi value. 6.3 ko neeche 6 kar doge to alag jawab aayega.

Bina decimals ke upar round karne ke liye `(9 * n + 9) / 10` likho. Integer division fraction kaat deta hai, aur pehle 9 jodne se wahi upar round ban jaata hai.

## Code likho

NULLs hatao, `ROW_NUMBER()` se rows ko number do, `COUNT(*) OVER` se gino, aur rank wali row rakho. Doosra tab wo sabse chhoti value leta hai jiske barabar ya neeche kam se kam 90% readings hain.

[[code-tabs]]

## Jaancho aur seekho

1, 2, 7, 10 aur 11 readings, bahut saari barabar values, aur sirf NULL wala station test karo.

**Time complexity:** har station ka ek sort, kul `O(N log N)`.

**Common mistakes:** rank ko neeche round karna, sirf distinct values ko rank dena, ya `PERCENT_RANK() <= 0.9` lagana, jo alag rule hai.
