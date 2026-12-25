## Samasya

**k chasers ko captain ke square s ke saath bithane aur k+1 gaps me ek-ek bottle rakhne ke tareeke gino.**

```text
Input    Output
11 4 6   20
```

Square 6 ke left me 5 squares hain aur right me bhi 5. Sirf 1 aur 2, ya 2 aur 1 chasers wale splits fit hote hain, aur har ek 10 deta hai.

## Samasya samjho

- Plan me chaser squares aur bottle squares dono tay hote hain.
- Captain ka square fixed hai; baaki chasers ke naam nahi.
- Jis gap me khaali square nahi, wahan 0 plans.

> **Note:** Gap sizes ka product hi ek seating ke liye bottle choices ki ginti hai.

## Hal tak pahuncho

### Example 1: saat squares, do chasers

n = 7, k = 2, s = 4 lo. Ya captain doosri chaser hai: uske left me squares 1 se 3 hain, wahan bottle, chaser, bottle chahiye, 1 tareeka; right me 3 squares me ek bottle, 3 tareeke. Ya wo pehli chaser hai, jo symmetry se 3 tareeke deta hai. Total 6.

**Kyun ye example?** Isse dono splits dikhte hain aur ye ki har taraf phir baari-baari wala pattern hai.

### Brute force

Har seating try karo aur gap sizes multiply karo. n badhte hi seatings bahut zyada ho jaati hain.

### Optimal

Chune squares left se right padho: bottle, chaser, bottle, ..., bottle. Koi bhi 2k+1 squares ka set theek ek plan deta hai. Captain even position par hai. Uske left me a chasers hon to left ke s-1 me se 2a+1 aur right ke n-s me se 2(k-1-a)+1 squares chuno. a = 0 se k-1 tak products jodo, factorials aur unke inverse se.

## Code likho

Input padho, `countPlans` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:kho-kho-bottles-captain-seat-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: do end wale gaps bhool jaana, jisse odd ginti even ban jaati hai.

**Har gap ke andar ek choice aksar bas ek bada selection hota hai.**
