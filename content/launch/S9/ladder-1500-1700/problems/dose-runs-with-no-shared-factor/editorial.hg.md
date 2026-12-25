## Samasya

**Paas paas ke timers ke wo runs gino jisme koi do 1 se bada factor share nahi karte.**

```text
Input          Output
5              11
6 35 11 10 9
```

`6 35 11 10 9` me pehle teen timers par khatam hone wale runs 1, 2 aur 3 dete hain. Timer 10 ka 6 aur 35 se takraav hai, to uska run 11 se shuru hota hai. Timer 9 sirf 6 se takraata hai, jo pehle hi bahar hai.

## Samasya samjho

- Run paas paas wale timers ka block hai.
- Run ke andar har jodi matter karti hai, sirf padosi nahi.
- 1 ghante wala timer kabhi nahi takraata.

> **Note:** Do numbers 1 se bada factor tabhi share karte hain jab koi prime dono ko divide kare.

## Hal tak pahuncho

### Example 1: peeche tak pahunchne wala takraav

3, 4, 5, 9 lo. 3, 4, 5 par khatam hone wale runs 1, 2 aur 3 dete hain. 9 ka 3 se prime 3 ke zariye takraav hai, to start 4 par aa jaata hai aur run me 3 timers hain. Total 9.

**Kyun ye example?** Takraav un timers me hai jo padosi nahi, jise padosi wala check chhod deta.

### Brute force

Har start se run badhao jab tak naya timer pehle sab se coprime ho. Bahut saare 1 hon to ye 5 billion steps hain.

### Optimal

Calm run chhota karne par bhi calm rehta hai, to har right end ke liye ek sabse baayan sahi start hai, jo sirf right jaata hai. Naya number apne har prime ki pichli jagah tak ke starts ko rok deta hai. Har prime ki wo jagah rakho, maximum lo aur run ki length jodo. Smallest prime factor table har number ko zyada se zyada 20 steps me todti hai.

## Code likho

Input padho, `countRuns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:dose-runs-with-no-shared-facto-run]]

Time complexity O(A log log A + n log A) hai aur extra space O(A) hai.

Aam galti: jab prime bahut baayen dikha ho tab start ko peeche jaane dena.

**Har prime ki aakhri jagah rakho, to window kabhi peeche nahi jaati.**
