## Samasya

**`k` halts ke saare sets par `L` se lambi legs ki ginti jodo, modulo `1000000007`.**

```text
Input     Output
4 3 3     4
0 2 5 9
```

0, 2, 5 aur 9 wale stations ke chaar timetables hain. Leg par paani tabhi chahiye jab wo 3 km se zyada ho. Har timetable ginne par kul 4 refills aate hain.

## Samasya samjho

- `x_i` station `i` ka kilometre hai, pehle se sorted.
- Timetable `k` stations ka set hai; uski legs padosi halts ko jodti hain.
- `L` strict hai: theek `L` km par kuch nahi chahiye.

> **Note:** Timetables itne zyada hain ki dekhe nahi ja sakte. Har leg ke hisaab se gino.

## Hal tak pahuncho

### Example 1: teen stations, do halts

Stations 0, 1 aur 10 par, `k = 2` aur `L = 2`. Legs 1, 10 aur 9 km hain, har timetable me ek. Inme se do lambi hain, to jawab 2.

**Kyun ye example?** Do halts me station ka har pair theek ek baar leg banta hai, isse pairs ginne ka idea saaf dikhta hai.

### Brute force

`k` stations ka har set banao aur legs naapo. `n = 80000` par sets ki ginti me hazaron digits hote hain.

### Optimal

Sum ko ulta karo. Pair `i < j` ek leg `C(n - (j - i) - 1, k - 2)` timetables me hota hai, kyunki baaki halts block `i..j` ke bahar hote hain. Fix `j` ke liye door wale stations pehle `p` hain, aur `j` ke saath `p` sirf badhta hai. `i = 0..p-1` ke binomials lagataar hain, aur unka sum `C(n-1-j+p, k-1) - C(n-1-j, k-1)` hai. To har `j` O(1) me.

## Code likho

Input padho, `totalRefills` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:water-refill-legs-all-timetabl-run]]

Time complexity O(n + log MOD) hai aur extra space O(n) hai.

Aam galti: line ke sirf padosi stations check karna. Leg kai stations ko chhod sakti hai.

**Sets par nahi, pairs par jodo, aur binomials ki lambi line ko ek antar me badlo.**
