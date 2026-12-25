## Samasya

**Halwaiyon ke saare pairs me se K sabse bade gcd jodo.**

```text
Input   Output
3 2     5
4 6 9
```

Teeno pairs ka gcd 2, 1 aur 3 hai. K = 2 par 3 aur 2 wale pairs ko bonus milta hai, to total 5.

## Samasya samjho

- Pair matlab do alag halwai, chahe unke numbers barabar hon.
- K karib 5 billion tak ho sakta hai, to 64 bit chahiye.
- Total zyada se zyada karib 5 · 10^14 hai.

> **Note:** Bas ye matter karta hai ki har gcd value ke kitne pairs hain, ye nahi ki kaunse pairs.

## Hal tak pahuncho

### Example 1: ek value, sirf ek baar ginti

6, 12 aur 18 lo. d = 12 aur d = 18 ka ek hi multiple hai, to koi pair nahi. d = 6 ke liye teeno multiples hain: 3 pairs, aur kuch bada pehle nahi gina gaya. d = 3 ke liye phir 3 pairs hain, par sab 6 par gine ja chuke, to exactly 0.

**Kyun ye example?** Isse dikhta hai ki bade multiples ko ghatana kyun zaroori hai.

### Brute force

Har pair ka gcd lo aur values gino. Ye karib 5 billion gcd hain.

### Optimal

Ek tay `d` ke liye wo numbers gino jinhe `d` divide karta hai, `c`. Unke `c(c−1)/2` pairs ka gcd `d`, `2d`, `3d` waghera hota hai. Sabse bade `d` se neeche aao, taaki bade multiples ke exact counts taiyaar hon; unhe ghatao. Phir `min(K, exact)` pairs lo, har ek `d` rupaye ka, aur `K` kam karo.

## Code likho

Input padho, `topSum` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:best-k-pairs-sweet-bonus-run]]

Time complexity O(n + A log A) hai aur extra space O(A) hai.

Aam galti: ghatana bhool jaana, jisse ek pair ko kai baar bonus milta hai.

**Pehle "d ke multiple" wale pairs gino, phir ghata kar "exactly d" nikalo.**
