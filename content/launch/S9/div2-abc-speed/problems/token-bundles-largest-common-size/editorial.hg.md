## Samasya

**S tokens ko M tak ke k bundles me aise baanto ki saare sizes ka common divisor sabse bada ho.**

```text
Input     Output
40 3 18   8
          16 16 8
```

40 = 8 · 5. 8 ke paanch packs teen bundles me jaate hain, har bundle me zyada se zyada 2 packs: 2, 2 aur 1.

## Samasya samjho

- `S` poora use hota hai, to sizes ka sum `S` hai.
- `g` har size ko divide karta hai, to `S` ko bhi.
- Best `g` wala koi bhi split accept hai.

> **Note:** Packs me bundle ki limit `M // g` hai, neeche round karke. Yahi rounding bade `g` ko bahar kar sakti hai.

## Hal tak pahuncho

### Example 1: limit jo rokti hai

S = 24, k = 3, M = 11 lo. g = 12 se 3 bundles ke liye sirf 2 packs, kam hain. g = 8 se 3 packs aur har bundle me 1 pack ki jagah, to sizes 8, 8, 8.

**Kyun ye example?** Sabse bada divisor pehle test me fail hota hai aur agla theek baithta hai.

### Brute force

g ko min(M, S) se neeche gino aur pehla chalne wala lo. Ye 10^12 steps tak ja sakta hai.

### Optimal

g har bundle ko divide karta hai, isliye S ko bhi. S ke divisors kam hote hain aur d aur S/d ki jodi me aate hain jahan d zyada se zyada √S hai, to lagbhag 10^6 steps me sab mil jaate hain. Divisor g ke liye S/g packs hain. Wo k bundles me tabhi aate hain jab k ≤ S/g ≤ k · (M//g). Aisa sabse bada g lo. Har bundle ko S/g ÷ k packs do aur pehle kuch ko ek extra. Koi divisor na chale to g = 1 bhi fail hai, to -1.

## Code likho

Input padho, `splitTokens` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:token-bundles-largest-common-s-run]]

Time complexity O(√S + k) hai aur extra space O(k) hai.

Aam galti: sirf g ≤ M check karna. Bundle me poore packs aate hain, to asli jagah k · (M//g) hai.

**Jo har hisse ko divide kare, wo total ko bhi divide karta hai.**
