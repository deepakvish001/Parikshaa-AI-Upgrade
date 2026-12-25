## Samasya

**Har block ke liye probability nikaalo ki usme se chune do alag passengers ek coach me hon.**

```text
Input     Output
4 4       866666673
3 1 0 2   500000004
1 4       1
1 2       -1
4 4
3 3
```

Block 1 se 4 me coaches 3, 1, 0, 2 hain: 6 passengers, 15 jodiyan. Coach 1 se 3 jodiyan aur coach 4 se 1, to jawab 4/15 hai, jo 866666673 print hota hai.

## Samasya samjho

- Draw do alag logon ko chunta hai, ek hi aadmi do baar nahi.
- Block ki har jodi ka chance barabar hai, to probability achhi jodiyan bata saari jodiyan hai.
- 0 ya 1 passenger wale block me koi jodi nahi, wahan -1 print hota hai.

> **Note:** Block me zyada se zyada 50000000 passengers hote hain, jo modulus se kam hai, to denominator modulo p kabhi 0 nahi hota.

## Hal tak pahuncho

### Example 1: do coaches

Coaches 2 aur 3. Kul 10 jodiyan. Coach ke andar ki jodiyan 1 aur 3 hain, yaani 4 achhi jodiyan aur jawab 2/5. Formula se: T = 5 aur S = 13, aur (13 - 5) / 20 = 2/5.

**Kyun ye example?** Ye itna chhota hai ki har jodi likhi ja sakti hai, aur formula check ho jaata hai.

### Brute force

Har draw ke liye block par chalo aur jodiyan jodo. 50000 draws me se har ek par 50000 steps tak.

### Optimal

`x` size ka coach `x(x-1)/2` achhi jodiyan deta hai, aur block me `T(T-1)/2` jodiyan hain. Aadhe kat jaate hain, to jawab `(S - T) / (T(T-1))` hai, jahan `S` har `x * x` ka sum hai. `x` aur `x * x` ke prefix sums se `T` aur `S` turant milte hain. `S - T` ko `T(T-1)` ke inverse se multiply karo.

## Code likho

Input padho, `sameCoach` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-passengers-same-coach-run]]

Time complexity O(n + q log p) hai aur extra space O(n) hai.

Aam galti: `T * (T - 1)` ko 32-bit integer me nikaalna. `T` 50 million ho sakta hai, to product ko 64 bit chahiye.

**Modulo p me probability ka matlab hai achhi ginti guna kul ginti ka inverse.**
