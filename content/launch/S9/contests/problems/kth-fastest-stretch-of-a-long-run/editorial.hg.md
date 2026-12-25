## Samasya

**Lagataar laps ke saare stretches me k-th sabse chhoti pace nikaalo.**

```text
Input    Output
3 2      0.225000
100 30
100 20
100 25
```

Chhe stretches ki paces 0.2, 0.225, 0.25, 0.25, 0.25 aur 0.3 hain, to doosri 0.225 hai.

## Samasya samjho

- Pace total time divided by total lambai hai, lap paces ka average nahi.
- Sabse bade size par lagbhag 50 million stretches hote hain.
- Barabar paces alag alag gini jaati hain, to k ek hi value batata hai.

> **Note:** x badhne par pace x tak wale stretches ki ginti sirf badhti hai, to x par bisection ho sakta hai.

## Hal tak pahuncho

### Example 1: bahut alag lambai wale do laps

10 metres ka lap 9 seconds me aur 90 metres ka lap 9 seconds me lo. Lap paces 0.9 aur 0.1 hain. Dono ki saath wali pace 18 / 100 = 0.18 hai, average 0.5 nahi. Guess x = 0.2 par t - x d ki values 7 aur -9 hain, prefix sums 0, 7, -2. Aisi jodiyan do hain jinme baad wala sum pehle se bada nahi, to do stretches ki pace 0.2 tak hai.

**Kyun ye example?** Ye dikhata hai ki ginne se pehle ratio ko sum me badalna kyun zaroori hai.

### Brute force

Har stretch ki pace nikaalo aur sabko sort karo. lagbhag 50 million numbers, bahut slow aur bahut bade.

### Optimal

Stretch ki pace x tak tabhi hai jab uska t - x d ka jod 0 ya kam ho. Prefix sums Q me iska matlab i < j ke liye Q[j] <= Q[i]. Merge sort aisi jodiyan O(n log n) me ginta hai. x ko 0 aur 1001 ke beech lagbhag 32 baar aadha karo aur wo sabse chhota x lautao jiski ginti k tak pahunche.

## Code likho

Input padho, `kthPace` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:kth-fastest-stretch-of-a-long-run]]

Time complexity O(n log n · 32) hai aur extra space O(n) hai.

Aam galti: Lap paces ka average lena, ya prefix sums float me rakhna.

**Ratios ko rank karne ke liye ratio guess karo aur har comparison ko sum bana do.**
