## Samasya

**L se R tak ke ticket numbers jodkar likho aur digits tab tak jodo jab tak ek digit bache.**

```text
Input   Output
4       2
8 11    5
5 5     9
4 5     9
9 9
```

Pehli strip 891011 hai, digits ka total 20 aur phir 2. Strips 5, 45 aur 9 se 5, 9 aur 9 milte hain.

## Samasya samjho

- Strip me 10^18 se bhi bahut zyada digits ho sakte hain, to use banaya nahi ja sakta.
- Jawab kabhi 0 nahi hota, kyunki strip me koi non-zero digit hai.
- Har strip alag hai.

> **Note:** Kisi number aur uske digits ke sum ko 9 se divide karne par same remainder aata hai, kyunki 10, 100, 1000 sab 1 chhodte hain.

## Hal tak pahuncho

### Example 1: ek chhoti strip jo power of ten paar karti hai

98 se 101 lo, strip 9899100101 hai. Digits ka jod 9+8+9+9+1+0+0+1+0+1 = 38, phir 11, phir 2. Numbers ka jod 398 hai, aur 398 ko 9 se divide karne par 2 bachta hai.

**Kyun ye example?** Strip ke andar numbers ki lambai badalti hai, par niyam ko farak nahi padta ki ek number kahan khatam hua.

### Brute force

Strip ko text me banao aur digits jodo. 10^18 numbers ki range to likhi bhi nahi ja sakti.

### Optimal

Strip ka 9 wala remainder `L + (L+1) + ... + R` jaisa hai, jo `(L+R)·(R−L+1)/2` hai. `(L+R) mod 9` aur `(R−L+1) mod 9` lo. Dono ko guna karo, phir 5 se guna karo, jo modulo 9 me 2 ko ulta karta hai. Result 0 ho to digit 9 hai.

## Code likho

Input padho, `stripDigit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:long-ticket-strip-single-digit-run]]

Time complexity O(1) per strip hai aur extra space O(1) hai.

Aam galti: `(L+R)·(R−L+1)/2` ko seedha 64-bit me nikaalna, jo overflow karta hai.

**Digit sum numbers ka order aur lambai bhool jaata hai, par 9 wala remainder yaad rakhta hai.**
