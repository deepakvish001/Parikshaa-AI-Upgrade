## Samasya

**Abhi kitne beds chahiye, aur kitni akeli cancellations is number ko kam karengi.**

```text
Input   Output
3       2 1
1 5
3 8
6 9
```

Minute 3 se 5 aur 6 se 8 tak load 2 hai. Kaam ki booking ko dono cover karne honge, aur ye sirf 3 se 8 wali karti hai.

## Samasya samjho

- Har booking apne start ko cover karti hai, end ko nahi.
- Beds utne chahiye jitna sabse bada overlap hai.
- Same bookings bhi alag bookings hain.

> **Note:** Ek booking cancel karne se answer zyada se zyada 1 ghat sakta hai.

## Hal tak pahuncho

### Example 1: do busy hisse

Bookings lo 0 se 100, 1 se 3, 2 se 4, 10 se 12 aur 11 se 13. Load 2 se 3 aur 11 se 12 tak 3 hai. Sirf 0 se 100 wali booking minute 2 ko cover karti hai aur minute 12 tak bhi chalti hai, to count 1 hai.

**Kyun ye example?** Full load do baar aata hai, isliye sirf ek busy moment dekhna kaafi nahi.

### Brute force

Har booking cancel karke baaki par dobara sweep karo. 40000 bookings par ye ek billion se zyada steps hain.

### Optimal

Cancellation se peak tabhi ghatta hai jab booking full load ke har moment ko cover kare. Booking ek lagataar hissa hai, to itna kaafi hai ki usme pehla aur aakhri aisa moment aa jaye. Saare starts aur ends sort karo, same time par ends pehle. Chalta load rakho. Peak wale pehle hisse ka start aur aakhri hisse ka end yaad rakho. Phir `l ≤ first` aur `r ≥ last` wali bookings gino.

## Code likho

Input padho, `savingBookings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bed-bookings-that-save-a-bed-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: same minute par start ko end se pehle lena. Tab sirf haath badalne wala bed do baar gin liya jaata hai.

**Maximum ko girana ho to ek change ko har us jagah chhoona hoga jahan maximum aata hai.**
