## Samasya

**Har genre ke beech wale listener ko average listener se compare karo.**

## Samasya samjho

Unit listener hai, play nahi, isliye pehle har listener ka jod nikalo. Genre list `tracks` se aati hai, taaki chup genres bache rahein.

> **Note:** `n` rows mein positions `(n + 1) / 2` aur `(n + 2) / 2` odd `n` par ek hi row hain aur even par do beech wali rows.

## Hal tak pahuncho

**Kyun ye example?** Ghazal mein ek bhaari listener 600 par hai. Mean 300 tak uchhalta hai jabki median 200 par rehta hai.

Median function ke bina sort karke position se chuno. `ROW_NUMBER` hi lagana hai, `RANK` ya `DENSE_RANK` nahi: barabar totals alag log hain aur har ek ek jagah leta hai.

Skew test mein rounding ki zarurat nahi. Mean `sum / n` hai aur median `m / 2`, jahan `m` do beech wali values ka jod hai. To `2 * sum` ko `m * n` se compare karo, sab integers. Pehle round karne se chhota fark balanced lag sakta hai.

## Code likho

`totals` unit tay karta hai, `ordered` number deta hai, `stats` har genre ko teen numbers mein samet deta hai, aur aakhri `LEFT JOIN` khaali genres wapas laata hai.

[[code-tabs]]

Doosra tab dono siron se beech dhundhta hai aur use dono directions mein `listener` ka tie-break chahiye.

## Jaancho aur seekho

Even count, barabar totals, 0 total, crashed plays, bina tag track aur bina play wala genre try karo.

**Time complexity:** grouping aur har window ka ek sort, `O(n log n)`.

**Median lene se pehle tay karo ki ek row ka matlab kya hai.**
