## Samasya

**Saare periods par period ke XOR ka square jodo, modulo 1000000007.**

```text
Input     Output
4         30
1 2 3 1
```

1, 2, 3, 1 ke das periods ki values 1, 3, 0, 1, 2, 1, 0, 3, 2, 1 hain, aur unke squares ka sum 30 hai.

## Samasya samjho

- Period lagataar minutes ka hissa hai.
- Period ki value XOR hai, sum nahi.
- Jodne se pehle square lete hain.

> **Note:** Square linear nahi hota, isliye ek ek bit ginna kaafi nahi. Bits ko do do lena padta hai.

## Hal tak pahuncho

### Example 1: teen chhote minutes

2, 2 aur 1 lo. Prefixes 0, 2, 0 aur 1 hain. Prefixes ke chhe pairs 2, 0, 1, 2, 3 aur 1 dete hain. Squares 4, 0, 1, 4, 9 aur 1 hain, to sum 19 hai. Bit 1 inme se 3 values me on hai, yaani 3 guna 4. Bit 0 bhi 3 values me on hai, yaani 3 guna 1. Dono bits saath sirf 1 value me on hain, aur ye pair weight 2 ke saath do baar ginta hai, yaani 4. Total 12 + 3 + 4 = 19.

**Kyun ye example?** Isme square single bits aur bit pairs me tootta dikhta hai.

### Brute force

Har period ko minute minute badhao. 100000 minutes me ye karib 5 billion squares hain.

### Optimal

Prefix t pehle t minutes ka XOR hai, aur prefix 0 zero hai. Period ki value do prefixes ka XOR hai. `v = Σ 2^i` uske on bits par likho. Tab `v · v` on bits i aur j ke saare ordered pairs par `2^(i+j)` ka sum hai. To har i, j ke liye wo prefix pairs gino jo bit i par bhi alag hain aur bit j par bhi. Prefixes ko un do bits se chaar classes me baanto. Pair dono me alag tab hai jab classes 00 aur 11, ya 01 aur 10 hon. i aur j barabar hon to bas zeros guna ones. 400 bit pairs hain, har ek prefixes par ek pass.

## Code likho

Input padho, `totalStrain` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:monitor-strain-over-all-period-run]]

Time complexity O(20 · 20 · n) hai aur extra space O(n) hai.

Aam galti: modulo liye bina count ko weight se guna karna.

**Bits se bane number ka square bit pairs par ek sum hota hai.**
