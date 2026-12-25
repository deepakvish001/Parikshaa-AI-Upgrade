## Samasya

**Overs ko number kaise dein, har over ki balls kaise jodein aur match ka total kaise dein?**

```text
Input         Output
Sunday cup    Match: Sunday cup
1 4 0 6 2 0   1 6 13
              total 13 overs 1
```

Input ki doosri line over 1 hai. Uski chhe balls 13 banati hain, aur ek hi over hai isliye total bhi 13 hai.

## Samasya samjho

- Line 1 heading hai, over nahi.
- `NF` current line mein balls ki ginti hai.
- Koi over na ho tab bhi total line aati hai, do zero ke saath.

> **Note:** `NR` ab tak padhi saari lines ginta hai, heading ko bhi.

## Hal tak pahuncho

### Example 1: Ek chhota chase

`Chase`, phir `2 2` aur `0 6 1` lo. Line 1 `Match: Chase` print karti hai. Line 2 mein do fields, sum 4, to `1 2 4` print hota hai. Line 3 `2 3 7` deti hai. Aakhir mein `NR` 3 hai, to line `total 11 overs 2` banti hai.

**Kyun ye example?** Isse dikhta hai ki over number line number se ek kam hai aur har sum naye sire se shuru hota hai.

### Brute force

`read -a` wala shell loop balls ek ek karke jod sakta hai. Sahi hai par lamba, aur hazaaron lines par shell arithmetic slow hai.

### Optimal

Pehli line ko apna alag rule do aur `next` se khatam karo. Baaki har line par sum zero karo, `$1` se `$NF` tak chalo, grand total mein jodo aur `NR - 1`, `NF` aur sum print karo. `END` block aakhri line ke baad chalta hai; wahan bhi `NR` mein line count rehta hai.

## Code likho

Input padho, `sheet` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total balls) hai aur extra space O(1) hai.

Aam galti: Sum reset na karna, ya aisa total print karna jo kabhi set hi nahi hua, wo zero ki jagah khaali dikhta hai.

**Har line par reset, lines ke paar total, aur `t + 0` likho.**
