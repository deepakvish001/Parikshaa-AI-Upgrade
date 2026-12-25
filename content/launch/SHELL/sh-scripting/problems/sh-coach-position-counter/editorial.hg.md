## Samasya

**Ek train mein chaaron tarah ke kitne kitne coaches hain?**

```text
Input              Output
1                  AC=1 SLEEPER=2 GENERAL=1 OTHER=1
S1 S2 B1 GEN SLR
```

Paanch codes hain `S1`, `S2`, `B1`, `GEN` aur `SLR`. Do sleeper hain, ek AC, ek general, aur `SLR` teeno mein fit nahi hota, isliye wo `OTHER` hai.

## Samasya samjho

- Train ka har code function ke ek argument ke roop mein aata hai.
- Teen digits ya extra letter wala code `OTHER` hai.
- Har train alag gini jaati hai, zero se shuru karke.

> **Note:** kai galat codes sahi jaise hi dikhte hain.

## Hal tak pahuncho

### Example 1: milte julte codes

`B12`, `SL` aur `UR` lo. `B12` ek digit wale pattern se match nahi karta par `[ABH][0-9][0-9]` se karta hai, to AC `1` hota hai. `SL`, `S` se shuru hai, par `L` digit nahi, isliye wo `*` mein jaata hai. `UR`, `GEN | UR` se match karta hai.

**Kyun ye example?** sirf pehle letter se kind kabhi tay nahi hoti.

### Brute force

Har valid code ko `if` tests mein likho, `S1` se `S99` tak aur aage. Ginti sahi aati hai, par list sainkdon naamon ki ho jaati hai aur galti aasaan hai.

### Optimal

`for code in "$@"` se loop chalao aur har code ko `case` se group mein daalo. Pattern poore word se compare hota hai, `[0-9]` bilkul ek digit hai, aur `|` do choices jodta hai. Branches upar se try hoti hain, aur ant ka `*` baaki sab leta hai. Chaaron counters ko `local` banakar zero rakho, taaki har call nayi shuru ho.

## Code likho

Input padho, `count_rake` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total codes) hai aur extra space O(1) hai.

Aam galti: sleeper ke liye `S*` likhna; wo `SLR` aur `S1X` ko bhi le leta hai.

**Har `case` pattern mein theek theek likho ki sahi word kaisa dikhta hai, baaki `*` par chhodo.**
