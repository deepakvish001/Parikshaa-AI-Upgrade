## Samasya

**Line ko zyada se zyada k groups me aise kaato ki sabse bada (sum minus maximum) jitna ho sake chhota ho.**

```text
Input       Output
5 2         6
4 2 7 3 5
```

Cut 4 2 7 | 3 5 se kaam 6 aur 3 milta hai. Do groups ka koi cut dono ko 5 ya kam nahi rakhta.

## Samasya samjho

- Groups pados wale donors ke bante hain.
- Doctor har group se ek sabse badi value hata deta hai.
- Zyada groups use karne se nuksaan nahi.

> **Note:** Rule saada sum nahi hai, isliye sum balance karne se galat cuts milte hain.

## Hal tak pahuncho

### Example 1: badi values free seat jaisi

1 1 100 1 1 1 100 aur 2 counters lo. Ek 100 wale group ka kaam uske ones ke barabar hai. Cut 1 1 100 | 1 1 1 100 se 2 aur 3 milta hai, aur cut 1 1 100 1 | 1 1 100 se 3 aur 2. To answer 3 hai.

**Kyun ye example?** Har group ki sabse badi value free hai, isse cuts ki sahi jagah badal jaati hai.

### Brute force

Groups aur cut points par table ka kharcha n squared guna k hai, 100000 donors ke liye bahut slow.

### Optimal

Ek limit `X` tay karo. Donor group me aata hai to sum `t` se badhta hai aur maximum zyada se zyada `t` se, to kaam kabhi ghatta nahi. Isliye jab tak kaam `X` ke andar hai donors lete jao, phir naya group shuru karo. Isse sabse kam groups milte hain. Bade `X` par kam groups chahiye, to wo sabse chhota `X` binary search karo jise zyada se zyada `k` chahiye.

## Code likho

Input padho, `busiestCounter` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:donor-counters-doctor-takes-lo-run]]

Time complexity O(n log S) hai aur extra space O(1) hai.

Aam galti: naya group shuru karte waqt maximum reset karna bhoolna.

**Agar cost part ki length ke saath sirf badhti hai, to greedy check aur binary search chalta hai.**
