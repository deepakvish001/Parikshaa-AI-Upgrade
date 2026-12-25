## Samasya

**Whistles ki pehli ginti batao jiske baad spots ke letters photo se mil jaayein.**

```text
Input       Output
5           5
2 1 4 5 3
abcde
badec
```

Spot 1 aur 2 ko odd ginti chahiye. Spot 3, 4, 5 ko 3 ke multiple se 2 zyada chahiye. Aisi pehli ginti 5 hai.

## Samasya samjho

- Spots loops me bant jaate hain, aur athletes apne loop se bahar nahi jaate.
- `k` whistles ke baad loop ka word `k` jagah ghoom jaata hai.
- Word loop ki length se chhote rotation par bhi same dikh sakta hai.

> **Note:** Har loop ek hi `k` par sahi hona chahiye, to ye remainder conditions ka set hai.

## Hal tak pahuncho

### Example 1: apne loop me repeat hone wala word

4 spots ka ek loop lo jiska word `abab` aur photo `baba` hai, aur 3 spots ka doosra loop jiska word `xyz` aur photo `zxy` hai. Pehla loop har odd `k` par sahi hai, to uska step 2 hai. Doosre ko `k = 1, 4, 7` chahiye. Pehla odd 1 hai.

**Kyun ye example?** Pehle loop ka step 2 hai, 4 nahi. Yahan 4 use karoge to galat ginti dhundhoge.

### Brute force

Ek ek whistle bajao. Loop lengths 2, 3, 5, 7 aur kai primes ho sakti hain, to jawab me darjanon digits hote hain.

### Optimal

Har loop ke start letters aur photo letters loop ke order me likho. Sahi `k` wo jagahein hain jahan start word double photo word me dikhta hai; prefix function pehli jagah aur period deta hai. Conditions ek ek karke jodo: ab tak ke saare sahi `k` `K + x·M` hain. `x` ko 0 se naye period se pehle tak try karo. Koi na chale to -1. Warna `K` badhao, aur `M` ko period divided by gcd(M, period) se multiply karo.

## Code likho

Input padho, `earliestWhistle` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:whistle-drill-earliest-photo-t-run]]

Time complexity O(n · D), D is the number of digits of the answer hai aur extra space O(n) hai.

Aam galti: `M` ko poore period se multiply karna. 4 aur 6 jaise periods me common factor hai, aur tab sahi ginti chhoot jaati hai.

**Cycles remainders dete hain, aur remainders jodte waqt common factor aur bade numbers ka dhyan rakho.**
