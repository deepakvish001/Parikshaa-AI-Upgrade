## Samasya

**Wo pehli baari batao jisse Ravi ki jeet pakki ho, ya 0.**

```text
Input   Output
4       1
10 3    0
9 3     0
1 5     3
4 10
```

10 parcels aur k = 3 par haarne wale size 1, 5, 9 hain. Ravi 1 uthakar 9 par pahunchta hai. 9 ka dher pehle se haarne wala size hai, to 0 aata hai.

## Samasya samjho

- Jo aakhri parcel uthata hai wo haarta hai, ye aam game ka ulta hai.
- Zyada se zyada ek hi take haarne wale size par le jaata hai.
- Numbers 10^18 tak hain, to table banana mumkin nahi.

> **Note:** Pehle chhote dheron ki table haath se banao. Kuch hi rows me pattern dikh jaata hai.

## Hal tak pahuncho

### Example 1: limit 4 wala

k = 4 aur 13 ka dher lo. Haarne wale size 1, 6, 11, 16 hain. Ravi 2 uthakar 11 chhodta hai. Sunil jo bhi uthaye, maano x, Ravi phir 5 - x uthata hai aur 6 chhodta hai, phir 1.

**Kyun ye example?** Isse dikhta hai ki jawabi chaal dher ko har baar haarne wale size par kaise rakhti hai.

### Brute force

Har size ko 1 se upar mark karo: agar koi take haarne wale size par le jaaye to wo jeetta hai. Har parcel ki ek row chahiye, 10^18 parcels ke liye namumkin.

### Optimal

1 ka dher haarne wala hai. Haarne wale size p se, p + 1 se p + k tak sab wapas p par ja sakte hain, to wo jeette hain. Size p + k + 1 sirf jeetne wale size par pahunch sakta hai, to wo haarta hai. Isliye haarne wale size wo hain jahan `(n - 1) % (k + 1) == 0`, aur baaki har size se Ravi wahi remainder uthata hai.

## Code likho

Input padho, `bestTake` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:last-parcel-goes-in-rain-run]]

Time complexity O(1) per pile hai aur extra space O(1) hai.

Aam galti: `n % (k + 1)` likhna, jo aakhri parcel se jeetne wale game ka jawab hai. Itne bade numbers par floating point lagana bhi.

**Ant me kaun jeetta hai ye badlo to haarne wale size khisak jaate hain, isliye sabse chhota dher pehle check karo.**
