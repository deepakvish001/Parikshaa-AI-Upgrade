## Samasya

**Har bag ka wazan us wazan se nikalo jo uske maalik ke aaram karte waqt uthaya gaya.**

```text
Input         Output
4 5           2 3 4 5
17 16 15 14
```

Sample 1 me coach ke bag ke bina notes 12, 11, 10 aur 9 hain. Unka jod 42 hai, jo 14 ka 3 guna hai.

## Samasya samjho

- Har note me ek ko chhodkar saare kits aur coach ka bag hai.
- Wazan poore numbers hain, kam se kam 1.
- Jin notes ko koi wazan nahi de sakte unka jawab `-1` hai.

> **Note:** Notes ka jod 32-bit limit paar kar sakta hai, to 64-bit numbers lo.

## Hal tak pahuncho

### Example 1: teen athletes, coach ka bag nahi

Notes 9, 8 aur 7 aur c = 0 lo. Jod 24 hai. Har bag do baar gina gaya, to saare bags 12 ke hain. Wazan 3, 4 aur 5.

**Kyun ye example?** Chhote numbers se dikhta hai ki har bag kitni baar gina jaata hai.

### Brute force

Saare bags ka har mumkin total try karo. Total lagbhag ek lakh arab tak ho sakta hai, itne tries bahut zyada hain.

### Optimal

Har note me se c ghatao. Ab har bag theek n-1 notes me hai, to unka jod total S ka n-1 guna hai. Divide na ho to -1. Har wazan S minus bina c wala note hai. 1 se kam wazan ka matlab bhi -1.

## Code likho

Input padho, `kitWeights` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:kit-weights-from-carry-totals-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: bhool jaana ki wazan kam se kam 1 hona chahiye.

**Pehle saari equations jod do.**
