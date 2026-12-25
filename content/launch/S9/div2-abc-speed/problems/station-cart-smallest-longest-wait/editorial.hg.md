## Samasya

**Cart ki trips aise plan karo ki sabse lamba wait jitna ho sake chhota ho.**

```text
Input     Output
4 2 10    10
0 5 5 5
```

Pehli trip minute 5 tak rok kar saare waits 10 ke andar rehte hain.

## Samasya samjho

- Trip me zyada se zyada `c` passengers, aane ke kram me lene se koi nuksaan nahi.
- Cart ko wapas aane me `d` minute lagte hain.
- Gate par rukna cart ke liye free hai, passengers ke liye nahi.

> **Note:** Turant nikalna hamesha sahi nahi, aur har trip bharna bhi nahi.

## Hal tak pahuncho

### Example 1: ek tay wait

c = 2, d = 10, times 0, 1, 1. W = 9 try karo. Passenger 1 minute 0 par, phir baaki do minute 10 par, waits 9. To W = 9 chalta hai. W = 8 par doosri trip minute 9 se pehle shuru nahi ho sakti, aur tab saare waits 8 ke andar nahi rehte.

**Kyun ye example?** Isse dikhta hai ki ek W kaise check hota hai.

### Brute force

Queue ko trips me kaatne ka har tareeka try karo. Ye 2^(n-1) tareeke hain.

### Optimal

Agar W wale waits chalte hain to bada W bhi chalta hai, to 0 se n·d tak W par binary search karo. Riders aane ke kram me jaate hain. leave[j] wo sabse jaldi minute hai jab pehle j passengers jaa chuke hon; jaldi hamesha behtar. Aakhri trip i+1 se j le to wo max(leave[i] + d, t[j]) par nikalti hai, aur ye t[i+1] + W se zyada nahi ho sakta, j - i ≤ c ke saath. Sahi starts ek window banate hain jo sirf right jaati hai, to deque sabse chhota leave[i] rakhta hai.

## Code likho

Input padho, `smallestWait` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:station-cart-smallest-longest-run]]

Time complexity O(n log(n·d)) hai aur extra space O(n) hai.

Aam galti: deadline tak har trip ko jitna ho sake bharna. Der se nikalna baad ki har trip ko late karta hai.

**Jawab par search karo, phir har prefix ko jitni jaldi ho sake khatam karo.**
