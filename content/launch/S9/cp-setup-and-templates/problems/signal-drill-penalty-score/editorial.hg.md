## Samasya

**Har trainee ke cleared drills gino aur unki penalty jodo.**

```text
Input       Output
1           2 30
6 10
3 7 FAIL
5 7 JAM
8 7 PASS
9 4 FAIL
12 9 PASS
15 7 FAIL
```

Drill 7 me minute 8 ke pass se pehle ek asli fail hai, to penalty 18. Drill 9 ki 12. Drill 4 kuch nahi jodta, aur total 30 hai.

## Samasya samjho

- Drill ka sirf pehla `PASS` aur usse pehle ke `FAIL` maayne rakhte hain.
- `JAM` se kuch nahi badalta.
- Har trainee ek alag test case hai.

> **Note:** Drill number ek billion tak jaate hain, isliye map ya set lo, number se index hone wala array nahi.

## Hal tak pahuncho

### Example 1: ek fail jiski penalty kabhi nahi lagti

`f = 5` lo: minute 1 par drill 2 FAIL, minute 2 par drill 3 FAIL aur minute 6 par drill 3 PASS. Drill 3 ki penalty 6 + 5 = 11. Drill 2 clear nahi hua, to uska fail kuch nahi jodta. Jawab 1 11 hai.

**Kyun ye example?** Fail hote hi penalty jodne se 16 aata, aur yahi sabse aam galti hai.

### Brute force

Har PASS par poore log me peeche dekho. Ye quadratic hai, 40000 attempts ke liye slow, par chhote logs par compare karne ke liye badhiya.

### Optimal

Log kram se padho. Cleared drill skip karo. FAIL par us drill ka counter badhao. PASS par use cleared mark karo aur `minute + f × counter` jodo. Total 64-bit rakho.

## Code likho

Input padho, `drillScore` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:signal-drill-penalty-score-run]]

Time complexity O(n) expected per log hai aur extra space O(n) hai.

Aam galti: map ko trainees wale loop ke bahar banana aur kabhi saaf na karna.

**Multi-test problem me jo bhi yaad rakhna hai, wo case ke andar paida ho.**
