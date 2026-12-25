## Samasya

**Wo pehli chaalein gino jo doosre courier ko haarne wali position me chhodti hain.**

```text
Input      Output
3          2
10 11 12
```

Dher 10, 11 aur 12 ke numbers 5, 1, 6 hain. XOR 2 hai, to dheron ko 7, 3 ya 4 banna hoga. Sirf 3 aur 4 mil sakte hain.

## Samasya samjho

- Chaal ek hi dher se leti hai aur uske aadhe se zyada kabhi nahi.
- 1 parcel wale dher ki koi chaal nahi.
- Ginti chaalon ki hai, par ek dher zyada se zyada ek deta hai.

> **Note:** Pattern chhote dheron ke Grundy numbers chhaapne se milta hai.

## Hal tak pahuncho

### Example 1: bade number tak pahunchna

6 wale dher ka number 3 hai. Uski chaalein 3, 4 aur 5 parcels tak jaati hain, jinke numbers 0, 2 aur 1 hain. To 0, 1 aur 2 har ek theek ek baar aata hai.

**Kyun ye example?** Isse dikhta hai ki pahunchne wale numbers bina repeat ke ek block hain.

### Brute force

Saare dher sizes par game search karo. 10^18 tak sizes me to ek table bhi namumkin hai.

### Optimal

Values chhaapne par dikhta hai ki even x ke liye `g(x) = x/2` aur odd x ke liye `g((x-1)/2)`, yaani x ke aakhri one bits hatao aur aadha karo. X sab ka XOR ho. Dher `t = g XOR X` par jaakar jeetta hai. Apne number ke siwa har number jahan `2t + 1 ≤ a[i]` pahunchne wale sizes me theek ek baar aata hai, to wo theek ek chaal jodta hai. X 0 nahi, to t g se alag hai.

## Code likho

Input padho, `countWinningTakes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:half-pile-winning-first-moves-run]]

Time complexity O(n log a) hai aur extra space O(n) hai.

Aam galti: sirf tab ginna jab t g se chhota ho. Grundy number badh bhi sakta hai.

**Chhote Grundy values chhaapo, pattern dhundo, phir dekho har chaal kahan pahunch sakti hai.**
