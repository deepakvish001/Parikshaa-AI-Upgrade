## Samasya

**Wo sabse chhoti whole speed batao jisse train aakhri section minute H tak paar kar le.**

```text
Input    Output
3 9      4
10 6 4
1 5 4
```

Speed 4 par paar karne ke time 3, 2 aur 1 hain. Train signal 1 se minute 0, signal 2 se minute 5 aur signal 3 se minute 8 par nikalti hai, aur 9 par pahunchti hai.

## Samasya samjho

- `d[i]` lambai hai aur `p[i]` signal `i` ke green minutes ke beech ka gap.
- Paar karne ka time `d[i] / v` upar round karke hai.
- `-1` ka matlab sabse tez train bhi signals ki wajah se late hai.

> **Note:** Rukna sirf section se pehle hota hai, aakhri section ke baad kabhi nahi.

## Hal tak pahuncho

### Example 1: do sections

H = 8, lambai 6 aur 5, gaps 1 aur 4 lo. Speed 2 par pehla section 3 minute leta hai, train 4 tak rukti hai aur phir 3 minute leti hai, to 7 par pahunchti hai. Speed 1 par wo 6 + 2 + 5 = 13 par pahunchti hai. Jawab 2 hai.

**Kyun ye example?** Doosre signal ka wait speed ke farak ka kuch hissa chhupa deta hai, isliye formula mushkil hai par chakkar aasaan.

### Brute force

Speed 1, phir 2, aise try karo. Jawab 10^9 ke paas ho sakta hai aur har try me 40000 sections chalne padte hain, to ye bekaar hai.

### Optimal

Tez train har signal par der se nahi pahunchti, to der se nikalti bhi nahi. Matlab agar speed v chalti hai to har badi speed bhi chalti hai. 1 aur 10^9 ke beech binary search karo, lagbhag 30 chakkar. Chakkar me time ko p ke agle multiple par le jao, phir upar round kiya hua paar karne ka time jodo. Time H se aage jaate hi ruk jao. Agar 10^9 bhi fail ho, to -1.

## Code likho

Input padho, `minSpeed` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:slowest-speed-past-timed-gates-run]]

Time complexity O(n log D), D is the longest section hai aur extra space O(1) besides the input hai.

Aam galti: time ko 32-bit integer me rakhna. Wo lagbhag 10^14 tak ja sakta hai.

**Jab haan wala jawab har badi value par haan hi rahe, to jawab par search karo aur sirf check karo.**
