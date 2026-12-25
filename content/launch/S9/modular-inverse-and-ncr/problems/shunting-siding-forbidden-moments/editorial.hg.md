## Samasya

**Wo push-pull lists gino jo valid hain aur kisi red moment par nahi pahunchti.**

```text
Input   Output
3 3     0
1 0
2 2
3 1
```

`n = 3` me pehla move hamesha `(1, 0)` deta hai. Wo moment red hai, to jawab 0.

## Samasya samjho

- Red moment ek pair hai (ho chuke pushes, ho chuke pulls).
- Pulls kabhi pushes se zyada nahi ho sakte, yehi khali siding wala niyam hai.
- Saari lists `(n, n)` par khatam hoti hain.

> **Note:** Khali siding wala niyam red points ke beech har tukde par lagna chahiye, sirf shuru se nahi.

## Hal tak pahuncho

### Example 1: beech me ek red moment

`n = 2` lo, red `(1, 1)`. Lists IN, OUT, IN, OUT aur IN, IN, OUT, OUT hain. Pehli `(1, 1)` par pahunchti hai, doosri nahi. To jawab 1.

**Kyun ye example?** Isse dikhta hai ki sirf us point se guzarne wali walks hatti hain, baaki bachti hain.

### Brute force

Pushes aur pulls par table bharo aur red cells chhodo. Cells lagbhag `n^2 / 2` hain, yahan 5 billion.

### Optimal

Red points ko pushes, phir pulls se sort karo aur `(n, n)` aakhir me jodo. Har point ke liye wo walks gino jinka pehla red point wahi hai. Us tak ki saari valid walks se shuru karo aur har pehle point `q` ke liye `first[q]` guna `q` se wahan ki walks ghatao. `(a, b)` se `(i, j)` ki valid walk `h = a - b` wagons ke saath shuru hoti hai. Saari walks `C(di+dj, di)` hain; khali siding se kheenchne wali mirror hokar `C(di+dj, di+h+1)` banti hain. Jawab aakhri point ki value hai.

## Code likho

Input padho, `countShunts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shunting-siding-forbidden-mome-run]]

Time complexity O(n + k^2) hai aur extra space O(n + k) hai.

Aam galti: do red points ke beech mirrored term bhool jaana, ya wahan `h = 0` lena.

**Points par pehli-hit counting, aur har tukde ke liye mirrored binomial.**
