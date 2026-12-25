## Samasya

**Aage peeche daudne wali runner start line par kitni baar pahunchti hai, ye gino.**

```text
Input         Output
3 100         5
130 -50 240
```

L = 100 ke saath positions 0, 130, 80, 320 hain. Teeno moves 100 ke multiple tak ek baar, ek baar aur teen baar pahunchte hain, yaani 5.

## Samasya samjho

- Positions negative ho sakti hain.
- Line se shuru karne par beep nahi, pahunchne par hota hai.
- Ek hi jagah se do baar guzro to do beep.

> **Note:** Track ko seedha karo to start line L ke har multiple par dikhti hai.

## Hal tak pahuncho

### Example 1: ek move jo line par rukta hai aur ek jo line chhodta hai

L = 7 aur moves 7 aur -7 lo. Pehla 0 se 7 jaata hai aur 7 par pahunchta hai: ek beep. Doosra 7 se wapas 0 aata hai aur 0 par pahunchta hai: ek aur beep, par 7 dobara nahi gina jata. Total 2.

**Kyun ye example?** Peeche wale move ke dono sire line par hain, isliye ends dhyan se sambhalne padte hain.

### Brute force

Metre dar metre chalo aur har position check karo. Ek hi move 10^9 metres ka ho sakta hai, to ye bahut slow hai.

### Optimal

p se q ke forward move me (p, q] ke multiples gino, yaani floor(q/L) - floor(p/L). Backward move me [q, p) ke multiples gino, yaani floor((p-1)/L) - floor((q-1)/L). Unhe 64-bit total me jodo.

## Code likho

Input padho, `lineTouches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:steps-onto-the-start-line-both-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: Negative positions par C++ ya Java ki division lagana, kyunki wo zero ki taraf round karti hai.

**Half open range me multiples gino, aur band sira direction se chuno.**
