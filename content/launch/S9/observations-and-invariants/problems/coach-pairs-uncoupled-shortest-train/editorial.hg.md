## Samasya

**Dono chaalon se ban sakne wali sabse chhoti train batao, aur unme dictionary order wali pehli.**

```text
Input     Output
cbaabca   a
```

Beech ke do `a` hatte hain, phir do `b`, phir do `c`. Ek `a` bachta hai.

## Samasya samjho

- `s` ka har letter ek coach hai.
- Hatane ke liye do same letter saath hone chahiye.
- Sirf `a` aur `c` jagah badal sakte hain.
- Kuch na bache to `-` print hota hai.

> **Note:** Swap se khud train chhoti nahi hoti. Uska kaam do same letters ko saath laana hai.

## Hal tak pahuncho

### Example 1: ek hissa jo khaali ho jaata hai

`bacacb` lo. Pehla `b` naya hissa kholta hai. Coaches `a`, `c`, `a`, `c` uske do bits palatte hain aur dono zero ho jaate hain. Aakhri `b` ko khaali hissa milta hai, to wo pehle `b` ko kaat deta hai. Kuch nahi bachta.

**Kyun ye example?** Shuru me koi do same letter saath nahi hain, phir bhi poori train gayab ho jaati hai.

### Brute force

Har ban sakne wali train se har chaal try karo. Aisi trains exponential hoti hain, to ye sirf das coaches tak chalta hai.

### Optimal

`b` sabko rokta hai, to letters sirf `a` aur `c` ke ek hisse ke andar mil sakte hain. Uske andar wo kahin bhi ja sakte hain, to har letter ki sirf parity bachti hai. Coaches ek baar padho aur hisson ka stack rakho. `a` ya `c` upar wale hisse ka ek bit palatta hai. `b` upar wale hisse ko hata deta hai agar wo khaali hai aur usse pehle `b` hai, warna naya hissa kholta hai. Har hisse me `a` pehle, phir `c` likho.

## Code likho

Input padho, `shortestTrain` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:coach-pairs-uncoupled-shortest-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sirf pehle se saath wale letters hatana. `aca` ke `a` ke jode ko pehle ek swap chahiye.

**Jab chaalein sirf kaatti aur jagah badalti hain, to dhoondho ki har block kya kabhi nahi khota.**
