## Samasya

**k drills aur unka order chuno taaki sabse zyada points milein.**

```text
Input   Output
4 2     21
10 1
12 9
9 0
3 2
```

Sample 1 me d = 9 wali drill pehle jaaye to kuch nahi khoti, aur d = 0 wali kahin bhi kuch nahi khoti.

## Samasya samjho

- Theek `k` drills chalti hain, chahe kuch negative points dein.
- Drill ka nuksaan us se pehle wali drills ke saath badhta hai.
- Order bhi tumhari pasand hai.

> **Note:** Order ye jaane bina tay ho sakta hai ki kaunsi drills chuni jaayengi. Isse ek mushkil chunaav do aasaan chunaavon me badal jaata hai.

## Hal tak pahuncho

### Example 1: teen drills, do lo

Drills (100, 0), (99, 50), (98, 49) aur k = 2 lo. Ghatte d ka order (99, 50), (98, 49), (100, 0) hai. (99, 50) phir (100, 0) se 199 milta hai. Baaki jodon se 99 + 49 = 148 aur 98 + 100 = 198.

**Kyun ye example?** Do sabse badi values poori kahani nahi hain, kyunki jagah matter karti hai.

### Brute force

k drills ka har ordered chunaav try karo. 3000 drills par ye bahut zyada hai.

### Optimal

Maano a, b se theek pehle chalti hai. Unhe ulta karne se total a ke d minus b ke d jitna badalta hai. Isliye best shaam me d kabhi badhta nahi. d se sort karo, bada pehle. Phir best[j] list se j drills lene ke baad ka best total hai, aur nayi drill use v - d·(j-1) se badhati hai. j ko bade se chhote update karo taaki drill ek hi baar lage.

## Code likho

Input padho, `bestTraining` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:coach-picks-fading-drills-run]]

Time complexity O(n log n + n · k) hai aur extra space O(k) hai.

Aam galti: pehle k sabse badi values chunna aur baad me order banana.

**Swap argument se order tay karo, phir table se chunaav karo.**
