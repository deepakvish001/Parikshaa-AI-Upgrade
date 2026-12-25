## Samasya

**Alag clubs ke beech sabse kam swaps se har athlete ko sahi lane me laao.**

```text
Input             Output
8                 8
2 1 4 3 6 5 8 7
1 1 2 2 3 3 4 4
```

Chaar 2-cycles hain, har ek ek hi club ki, to B = 4 aur M = 1. 2 joins chahiye: (8 - 4) + 4 = 8.

## Samasya samjho

- `b` ko follow karne par lanes cycles me bat jaati hain.
- Club rule ke bina jawab n minus cycles ki ginti hai.
- 2 ya zyada lambi ek hi club wali cycle band hai.

> **Note:** Har swap ya to ek cycle ko do me todta hai, ya do cycles ko ek me jodta hai.

## Hal tak pahuncho

### Example 1: ek hi club ki do band cycles

Club 1 ki do jodiyan aur club 2 ka ek athlete lo jo apni jagah par hai. Har band jodi ko doosre club ka saathi chahiye, aur sirf club 2 wala madad kar sakta hai, ek ke baad ek. To 2 saadhe swaps 2 + 4 = 6 ban jaate hain.

**Kyun ye example?** Ye dikhata hai ki jab band cycles ek hi club ki hon to unki jodi nahi ban sakti.

### Brute force

Breadth first search se saare arrangements dhoondho. Ye sirf 8 ke aaspaas athletes tak chalta hai.

### Optimal

Sorted line me n cycles hote hain. Band cycle ko sirf doosre club ke bahar wale se swap chhoo sakta hai, jo do cycles jodta hai aur baad me ek extra split maangta hai, yaani 2 swaps zyada. Ek join do band cycles ke kaam tabhi aata hai jab clubs alag hon, to kam se kam max(M, ceil(B / 2)) joins chahiye. Itne kaafi bhi hain, aur do clubs wali cycle allowed swaps se poori todi ja sakti hai.

## Code likho

Input padho, `minSwaps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lane-swaps-only-between-differ-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Har band cycle ka 1 lena, ya ek hi club ki cycles ki jodi banana.

**Pehle socho ek operation zyada se zyada kya theek karta hai, phir check karo ki wahan tak pahunch sakte ho.**
