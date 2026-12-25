## Samasya

**Sabse kam cost me saare players ki moves ek jaisi karo.**

```text
Input      Output
4 2        6
15 3 1 9
```

Move 0 ko kuch nahi chahiye. Moves 1, 2 aur 3 ka cost 2-2 hai, to jawab 6 hai.

## Samasya samjho

- Sikhana ek player aur ek move ke liye 1 cost ka hai.
- Move hatane me p ek hi baar lagta hai.
- Jo move kisi ko nahi aati, uska cost kuch nahi.

> **Note:** Koi bhi action ek saath do moves ko nahi chhuta.

## Hal tak pahuncho

### Example 1: paanch players, ek move

Paanch players, p = 3, aur sirf ek ko move 4 aati hai. Sikhane me 4, hatane me 3, to 3 me hata do. Agar chaar ko aati, to aakhri ko 1 me sikhana jeetta.

**Kyun ye example?** Isse dikhta hai ki faisla is par tikta hai ki kitno ko move aati hai.

### Brute force

Moves ka har final set try karo. 30 moves me karib ek billion sets hain.

### Optimal

30 bits me se har ek ko akele dekho. Gino kitne players c ke paas hai. c 0 ho to kuch nahi karna. Nahi to ant ya "sabke paas", cost n - c, ya "kisi ke paas nahi", cost p. Chhota wala jodo.

## Code likho

Input padho, `minEffort` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:kho-kho-one-playbook-moves-run]]

Time complexity O(30 · n) hai aur extra space O(1) hai.

Aam galti: move khone wale har player ke liye p dena. Wo ek hi baar lagta hai.

**Jab actions bits ko nahi milaate, ek bit solve karo aur jodo.**
