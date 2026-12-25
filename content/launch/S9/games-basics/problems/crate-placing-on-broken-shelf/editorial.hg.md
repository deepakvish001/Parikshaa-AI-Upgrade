## Samasya

**Wo sabse left pehla crate batao jiske baad jeet pakki rahe.**

```text
Input      Output
8 2        5
...#....
```

3 aur 4 ke gaps ke numbers 1 aur 2 hain, to total 3 hai. 4 ke gap ko kuch nahi aur 2 me kaatne se uska number 1 ho jaata hai, aur total 0.

## Samasya samjho

- Crate ek hi khali hisse ke andar rehta hai.
- Crate ke baad hisse ke dono taraf phir kabhi nahi milte.
- Jawab poori shelf ka slot number hai.

> **Note:** Grundy numbers se alag games XOR se judte hain, jaise Nim ke dher.

## Hal tak pahuncho

### Example 1: ek chhota gap

`k = 2` lo. Length 0 aur 1 me crate nahi aata, to number 0. Length 2 se 0 aur 0 bachte hain, to number 1. Length 3 se sirf 0 aur 1 bachte hain, to bhi 1. Length 4 se 0 aur 2 (number 1) ya 1 aur 1 (number 0) bachte hain, to number 2.

**Kyun ye example?** Isse mex wala step dikhta hai, jahan wo value chuni jaati hai jahan koi chaal nahi pahunchti.

### Brute force

Khali slots ke saare sets par search karo. Ye har slot par dugna hota hai aur 40 se bahut pehle fail hota hai.

### Optimal

L length ka gap ek game hai jiski chaal p aur L - k - p ke gaps chhodti hai. Uska number wo sabse chhoti value hai jo kisi `g[p] XOR g[L-k-p]` ke barabar nahi. Lengths neeche se upar bharo, ye O(n^2) hai. Saare gaps ke numbers XOR karo: 0 matlab -1. Warna placements left se right dekho aur pehli lo jiske baad XOR 0 ho.

## Code likho

Input padho, `firstCrate` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:crate-placing-on-broken-shelf-run]]

Time complexity O(n^2) hai aur extra space O(n) hai.

Aam galti: har length ka sirf jeet ya haar rakhna, ya baaki gaps bhool jaana.

**Alag-alag hisse apne Grundy numbers ke XOR se judte hain.**
