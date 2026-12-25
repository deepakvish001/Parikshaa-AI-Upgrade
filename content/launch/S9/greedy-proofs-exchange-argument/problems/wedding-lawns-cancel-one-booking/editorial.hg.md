## Samasya

**Theek ek booking cancel karo taaki kam se kam lawns lagen, aur achhe chunaav gino.**

```text
Input   Output
3       1 2
1 6
4 9
10 12
```

2 bookings wala ek hi busy hissa 4 se 6 tak hai, to unme se ek cancel karna faayda deta hai.

## Samasya samjho

- Lawns utne chahiye jitni bookings ek saath sabse zyada chalti hain.
- Booking apna lawn `s` se `e` se pehle tak rakhti hai.
- Doosra number bookings ginta hai, alag time ranges nahi.

> **Note:** Agar koi cancellation faayda na de, to har booking achha chunaav hai, to doosra number `n` hai.

## Hal tak pahuncho

### Example 1: peak jo do baar aata hai

Bookings (0, 8), (1, 2) aur (5, 6) lo. Do ek saath 1 se 2 tak aur phir 5 se 6 tak chalti hain. Dono hisse sirf (0, 8) cover karti hai, to jawab 1 lawn, 1 tareeka hai.

**Kyun ye example?** Sirf pehla busy hissa dekhne par do bookings gin li jaatin.

### Brute force

Har booking cancel karke peak phir se gino. Tez sweep ke saath bhi 40000 bookings par ye karib 1.6 billion steps hai.

### Optimal

Sabse badi ginti ko peak kaho. Ek cancellation ginti ko zyada se zyada 1 ghatati hai, aur sirf apne hours me. To peak tabhi girega jab booking peak tak pahunchne wale saare hisson ko cover kare. Booking me gap nahi hota, to pehle peak hisse ki shuruaat se aakhri ke ant tak cover karna kaafi hai. Saare start aur end points sort karo, same hour par end pehle, ek baar sweep karo, phir us range ko cover karne wali bookings gino.

## Code likho

Input padho, `cancelOne` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:wedding-lawns-cancel-one-booki-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: same hour par end se pehle start process karna.

**Ek interval se kai hisse cover karne ho to sirf pehla aur aakhri maayne rakhte hain.**
