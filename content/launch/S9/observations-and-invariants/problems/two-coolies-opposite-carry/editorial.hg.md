## Samasya

**Jab ulti dishaon wale carry ke joday free hon, to kam se kam kitne paid single carry chahiye.**

```text
Input       Output
5           2
2 0 1 0 0
0 0 1 1 1
```

Weighted sum 2 se 9 hota hai, farak 7 jo modulo 5 me 2 hai, to do paid carry chahiye. Dono totals 3 bags hain.

## Samasya samjho

- Bags na bante hain na khote hain, to a aur b ke totals barabar hone chahiye.
- Team move me do alag bags lagte hain, ek-ek disha me.
- Ring ka matlab coach n aur coach 1 padosi hain.

> **Note:** Coach 0 se gino aur har bag ko uske coach ka number do. In numbers ko jodo aur sirf n wala remainder rakho.

## Hal tak pahuncho

### Example 1: chaar coach ki ring

4 coach ki ring, a = 1 1 0 0, b = 0 0 1 1. Sum 0+1 = 1 se 2+3 = 5 hota hai. Farak 4 hai, jo modulo 4 me 0 hai. Team ise free kar sakti hai: coach 2 wala bag clockwise chalta hai aur coach 1 wala bag anticlockwise coach 4 me.

**Kyun ye example?** Seedha sum badla, par uska remainder nahi. Coach 1 se coach 4 wala step batata hai ki remainder kyu chahiye.

### Brute force

Bags ke saare arrangements search karo. Bahut bags aur coach hon to unki ginti kisi computer ke bas ki nahi.

### Optimal

Team move 1 jodta aur 1 ghataata hai, to `S = Σ i·a[i] mod n` wahi rehta hai. Totals barabar hon to barabar S wale do arrangements ek doosre me badle ja sakte hain: ek bag ko partner banakar baaki sab pehle coach me jama karo. Har paid carry S ko ±1 badalta hai. To modulo n me farak d ho to keemat `min(d, n − d)` hai; alag totals par −1.

## Code likho

Input padho, `soloCarries` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-coolies-opposite-carry-run]]

Time complexity O(n) hai aur extra space O(1) besides the input hai.

Aam galti: doosri disha se ghoomna bhoolna, ya Σ i·(b−a) ko 32-bit integer me nikaalna.

**Modulo n me weighted sum wo pakadta hai jo seedha total chhod deta hai.**
