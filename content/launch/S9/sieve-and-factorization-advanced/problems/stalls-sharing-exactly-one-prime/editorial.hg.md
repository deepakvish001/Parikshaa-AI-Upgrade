## Samasya

**Har visitor ke liye uski range ke wo stalls gino jo uske number ke saath theek ek prime share karte hain.**

```text
Input     Output
4 2       3
6 5 4 7   1
1 4 10
1 2 30
```

x = 10 par codes 6, 5 aur 4 ek ek prime, 2 ya 5, share karte hain, aur 7 kuch nahi, to jawab 3 hai.

## Samasya samjho

- Sirf ye matter karta hai ki kaunse primes divide karte hain, kitni baar nahi.
- Code 1 kuch share nahi karta.
- Stalls kabhi nahi badalte, to positions ki lists ek hi baar banti hain.

> **Note:** 100000 tak ke number me zyada se zyada 6 alag primes hote hain, kyunki 2 · 3 · 5 · 7 · 11 · 13 hi 30030 hai.

## Hal tak pahuncho

### Example 1: do primes share karne wala stall

x = 6 aur codes 12, 4, 9 lo. Products 2 aur 3 ka weight 1 hai aur 6 ka −2. Product 2 me 12 aur 4 aate hain, product 3 me 12 aur 9, product 6 me 12. Total 2 + 2 − 2 = 2 hai: codes 4 aur 9.

**Kyun ye example?** Do primes share karne wala stall do baar judta hai aur do baar ghatta hai.

### Brute force

Har range ka har stall gcd se check karo. Ye 2.5 billion gcd tak hai.

### Optimal

Alag primes ke har product `d` ke liye un stalls ki sorted positions rakho jinke code ko `d` divide karta hai. Har stall zyada se zyada 63 lists me jata hai. Visitor ke liye `x` ka har aisa `d > 1` lo, jisme `j` primes hain, do binary search se `[l, r]` ke andar ki positions gino, aur unhe `(−1)^(j+1) · j` weight se jodo. `k` primes share karne wala stall tab `Σ (−1)^(j+1) · j · C(k, j)` baar ginta hai, jo `k = 1` par 1 aur baaki har `k` par 0 hai.

## Code likho

Input padho, `countOne` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:stalls-sharing-exactly-one-pri-run]]

Time complexity O(A log log A + n · 2^w + q · 2^w · log n), w ≤ 6 hai aur extra space O(A + n · 2^w) hai.

Aam galti: har product ko weight 1 dena, jo kam se kam ek prime share karne wale stalls gin deta hai.

**"Kam se kam ek" ki jagah "theek ek" ginne ke liye inclusion-exclusion ke weights badlo.**
