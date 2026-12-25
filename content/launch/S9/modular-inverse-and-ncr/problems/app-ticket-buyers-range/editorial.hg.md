## Samasya

**Bahut si ranges ke liye probability nikaalo ki app users ki ginti range ke andar ho.**

```text
Input     Output
4 1 2 3   1
0 4       375000003
2 2       812500006
3 4
```

`a/b = 1/2` aur 4 passengers par ginti 0 se 4 ke 16 me se 1, 4, 6, 4 aur 1 outcomes hain.

## Samasya samjho

- Har passenger akele faisla leta hai, to probabilities multiply hoti hain.
- `l` aur `r` dono shaamil hain.
- `a = 0` aur `a = b` bhi ho sakte hain.

> **Note:** `b` zyada se zyada 10^9 hai, modulus se chhota, to uska inverse hota hai.

## Hal tak pahuncho

### Example 1: do passengers

n = 2 aur x = 1/3. Terms 4/9, 4/9 aur 1/9 hain. Range 1 se 2 ka jawab 4/9 + 1/9 = 5/9.

**Kyun ye example?** Isse dikhta hai ki barabar na hone wale chance terms ko kaise badalte hain.

### Brute force

Har sawaal ke liye `l` se `r` tak ke terms jodo. 30000 sawaalon par 100000 terms tak.

### Optimal

Theek `i` app users ka chance `C(n, i) * x^i * (1-x)^(n-i)` hai, kyunki pehle chunte ho kaunse passengers, phir multiply karte ho. Factorials, inverse factorials aur `x` aur `1-x` ki powers pehle banao. Terms ko prefix array me jodo. Sawaal ka jawab `P[r+1] - P[l]` hai, modulo p me non-negative banakar.

## Code likho

Input padho, `chances` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:app-ticket-buyers-range-run]]

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: har term ko pichhle se `x / (1-x)` multiply karke nikaalna. `x = 1` par ye 0 se divide karta hai aur har term 0 ho jaata hai.

**Saare terms ek baar banao, phir har range ka jawab ek subtraction se do.**
