## Samasya

**Har order ke liye range ke lcm ke divisors gino, modulo 1000000007.**

```text
Input   Output
3 3     6
2 3 4   4
1 3     3
1 2
3 3
```

2, 3, 4 ka lcm 12 hai jiske 6 divisors hain. 2, 3 ka 6 hai, 4 divisors, aur akele 4 ke 3.

## Samasya samjho

- lcm har prime ko range ke sabse bade exponent ke saath leta hai.
- Divisor count (exponent + 1) ka product hai.
- Jawab modulo 1000000007 me lete hain, lcm khud kabhi nahi banate.

> **Note:** Prime modulo me jawab lene se modular inverse se divide kar sakte hain.

## Hal tak pahuncho

### Example 1: telescoping product

Agar 2 ka sabse bada exponent 3 hai, to powers 2, 4 aur 8 maujood hain. Unke factors 2/1, 3/2 aur 4/3 hain, aur product 4 hai, yaani exactly 3 + 1. Usi power ki doosri copies kuch nahi badalti, kyunki har power ek hi baar ginti hai.

**Kyun ye example?** Isse maximum wala sawal "alag items" wale sawal me badal jata hai.

### Brute force

Har order ke liye range par chalo aur har prime ka sabse bada exponent rakho. Ye 2.5 billion steps tak hai.

### Optimal

Har stencil ko zyada se zyada 16 prime powers divide karti hain. `p^k` ko factor `(k+1)/k` do. Jawab `[l, r]` me milne wali alag powers ka product hai. Orders ko `r` se sort karo. Stencil `r` aaye to uske factors position `r` par guna karo aur wahi powers pichli jagah se hata do. Tab har power apni latest position par hoti hai, aur `l` se suffix product hi jawab hai. Fenwick tree dono kaam karta hai.

## Code likho

Input padho, `ringWays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rangoli-ring-cut-ways-per-rang-run]]

Time complexity O(A log log A + (n log A + q) log n) hai aur extra space O(A + n + q) hai.

Aam galti: sabse bade ki jagah latest stencil ka exponent rakhna.

**Range ka maximum "har level ek baar gino" ban sakta hai.**
