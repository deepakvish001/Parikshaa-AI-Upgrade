## Samasya

**Har khaali temperature ko usi station ki sabse haal ki pehle wali reading se bharo, aur batao woh kis din ki hai.**

## Samasya samjho

Har line rehti hai. Reading wali line apni value rakhti hai. Blank peeche dekhta hai, chahe jitna door, par aage kabhi nahi aur doosre station par kabhi nahi.

> **Note:** SQLite mein `LAG` ya `LAST_VALUE` se NULL skip karwane ka option nahi hai, isliye blocks hum khud banate hain.

## Hal tak pahuncho

1. Readings 9, blank, blank, blank. **Kyun ye example?** `LAG` sirf 1 line peeche dekhta hai aur fail hota hai.
2. Pehle hi din blank. **Kyun ye example?** Copy karne ko kuch nahi, isliye NULL hi rehna chahiye.

**Ek reading aur uske baad ke blanks milkar ek block hain.** `COUNT(temp)` NULL ko ginta nahi, isliye har station par running count tabhi badhta hai jab nayi reading aati hai:

| temp | 9 | NULL | NULL | 3 | NULL |
|---|---|---|---|---|---|
| run | 1 | 1 | 1 | 2 | 2 |

`station` aur `run` par partition karo: block ki pehli row hi reading hai, to `FIRST_VALUE` uska `temp` aur `day` baaki rows ko de deta hai. Block 0, yaani pehli reading se pehle, ka pehla temperature NULL hai; `CASE` se `taken_on` bhi NULL rehta hai.

## Code likho

Ek CTE blocks ko number deta hai, bahar wali query copy karti hai. Doosra tab har line se peeche ki taraf dhoondta hai.

[[code-tabs]]

## Jaancho aur seekho

Pehle sample mein run numbers 1, 1, 2, 2, 3 hain, to blanks 2 aur 4 lete hain.

**Time complexity:** station aur day se sorted data par do windows, `O(N log N)`. Lookup wala tareeka har line ke liye poore blank run par peeche chal sakta hai, run length `G` ho to `O(N·G)`.

**Aam galtiyan:** ek-step `LAG`; running `MAX`; doosre partition mein `station` bhool jaana.
