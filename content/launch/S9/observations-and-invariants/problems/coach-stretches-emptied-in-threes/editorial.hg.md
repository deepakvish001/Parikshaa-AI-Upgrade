## Samasya

**Wo tukde gino jinhe teen padosiyon me ek hi number jodkar poora zero kiya ja sake.**

```text
Input       Output
5           3
2 5 5 3 0
```

Coach 5 pehle se 0 hai. Coach 1-4 ke class totals 5, 5 aur 5 hain, to wo theek ho sakte hain, aur 1-5 bhi.

## Samasya samjho

- Step me negative number bhi jod sakte ho.
- Teeno coach tukde ke andar hone chahiye.
- Jawab lagbhag 5·10^9 tak ja sakta hai.

> **Note:** Positions ko classes 0, 1, 2, 0, 1, 2 do. Koi bhi teen padosi me har class ek baar hai.

## Hal tak pahuncho

### Example 1: left se theek karna

1, 3, 3, 2 lo. Coach 1-3 me -1 jodo: 0, 2, 2, 2. Coach 2-4 me -2 jodo: sab zero. Class totals 1+2 = 3, 3 aur 3 the, jo barabar hain.

**Kyun ye example?** Pehle coach ko sirf ek step theek kar sakta hai, isliye har step majboori hai. Class totals turant bata dete hain ki chalega ya nahi.

### Brute force

Har tukde ko left se theek karo aur aakhri do coach dekho. 5·10^9 tukde hain.

### Optimal

Step teeno class totals me d jodta hai, isliye unke differences kabhi nahi badalte. Sab zero ke liye totals barabar chahiye. Barabar totals kaafi bhi hain: left se majboori wale steps ke baad bas aakhri do coach bachte hain, aur unki classes teesri se alag hain, jiska total tab zero hai. Prefix totals ke saath tukda tab chalta hai jab joda `(S0 − S1, S1 − S2)` uske pehle aur ant par same ho. Barabar joday map se gino.

## Code likho

Input padho, `countStretches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:coach-stretches-emptied-in-thr-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: ginti 32 bits me rakhna, ya sirf ye dekhna ki seedha sum 3 se divide hota hai.

**Dhoondho ki operation kya nahi badal sakta, phir wo tukde gino jahan wo pehle se theek hai.**
