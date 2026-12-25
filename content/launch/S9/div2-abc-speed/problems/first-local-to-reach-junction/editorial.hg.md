## Samasya

**Junction par sabse jaldi arrival aur wo service batao.**

```text
Input      Output
4 20       45 2
5 12 30
25 10 20
0 20 40
2 25 35
```

Minute 20 par service 1 ki agli train 29 par, service 2 ki 25 par, service 3 ki 20 par aur service 4 ki 27 par hai. Ride time jodkar arrival 59, 45, 60 aur 62 hai. Service 2 sabse aage hai.

## Samasya samjho

- `f` pehla departure hai, `p` do trains ke beech ka time, `r` ride.
- Minute `t` par chhootne wali train me ab bhi chadh sakte ho.
- Barabar arrival par chhota service number jeetta hai.

> **Note:** Minute `f` se pehle service ki koi train hi nahi hoti, isliye wahan rounding formula mat lagao.

## Hal tak pahuncho

### Example 1: abhi chhootti train

Tum minute 30 par aate ho. Ek service 6 se shuru hokar har 8 minute par chalti hai: 6, 14, 22, 30. 30 wali train abhi khadi hai. Ride 10 ho to tum 40 par pahunchte ho.

**Kyun ye example?** `t - f` yahan `p` ka poora multiple hai, aur rounding ki galtiyan isi case me dikhti hain.

### Brute force

Service ki trains ek ek karke aage badhao jab tak koi `t` se pehle na ho. `p = 1` aur `t` ek arab ho to har service ke liye ek arab steps.

### Optimal

Har service ke liye, `t <= f` ho to `f` wali train. Warna `(t - f + p - 1) // p` periods chahiye, to departure `f` plus utne guna `p` hai. `r` jodo. Sabse chhota arrival rakho aur use tabhi badlo jab naya strictly chhota ho. 64-bit numbers lo, kyunki arrival 3 arab ke paas ja sakta hai.

## Code likho

Input padho, `firstArrival` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:first-local-to-reach-junction-run]]

Time complexity O(m) hai aur extra space O(m) hai.

Aam galti: pehle chhootne wali train chunna, pehle pahunchne wali nahi.

**Division se seedha agle departure par kudo, phir wo compare karo jo sach me matter karta hai.**
