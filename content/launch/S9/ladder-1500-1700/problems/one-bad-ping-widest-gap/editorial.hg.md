## Samasya

**Wo sabse chauda gap batao jo zyada se zyada ek ping chhod kar saare pings samjha de.**

```text
Input             Output
5                 30
10 40 70 33 100
```

Pings 10, 40, 70, 33 aur 100 me 33 chhodne par differences 30, 60 aur 90 bachte hain. Unka gcd 30 hai. 33 rakhne par gap bahut chhota ho jaata hai.

## Samasya samjho

- Saare sahi pings `d` se divide karne par same remainder dete hain.
- Ek ping ignore kar sakte ho, par zaroori nahi.
- `0` ka matlab "sabse bada gap koi nahi".

> **Note:** Pings ke order se jawab par farq nahi padta.

## Hal tak pahuncho

### Example 1: pehla ping galat

5, 12, 18, 24 lo. 5 se naapne par differences 7, 13, 19 hain, gcd 1. 5 ko chhodo aur 12 se naapo: differences 6 aur 12, gcd 6. Jawab 6.

**Kyun ye example?** Yahan jisse naap rahe the wahi ping kharab hai, to use badalna padta hai.

### Brute force

Har ping chhodo aur baaki sab ka gcd nikaalo. 100000 pings par ye karib 10 billion gcd steps hain.

### Optimal

Times gap `d` par tab fit hote hain jab `d` unme se ek se saare differences ko divide kare. To best gap un differences ka gcd hai. Ping `i` chhodne ke liye, jab `i` pehla nahi, usse pehle ke differences ka gcd baad wale gcd se jodo. Pehla ping chhodne par differences doosre ping se lo. Jawab in sab me sabse bada hai, aur koi bhi 0 ho to `0`.

## Code likho

Input padho, `widestGap` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-bad-ping-widest-gap-run]]

Time complexity O(n log T) hai aur extra space O(n) hai.

Aam galti: pehle ping par bharosa karke use reference rakhna, ya 0 gcd ko chhota gap samajhna.

**gcd se ek element hatane ke liye prefix aur suffix gcd rakho, aur reference element par nazar rakho.**
