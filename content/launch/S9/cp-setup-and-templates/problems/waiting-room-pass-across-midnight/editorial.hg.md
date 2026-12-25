## Samasya

**Har pass ke bache hue minute print karo, ya khatam ho gaya ho to -1.**

```text
Input             Output
4                 40
10:00 10:20 60    0
23:50 00:20 30    -1
09:00 11:00 100   10
23:59 00:09 20
```

Chaaron pass 20, 30, 120 aur 10 minute istemaal hue. Unki limit 60, 30, 100 aur 20 hai, to jawab 40, 0, -1 aur 10 hain.

## Samasya samjho

- `b` khareedne ka time hai aur `c` check ka time.
- Check ek din se kam baad hota hai, isliye istemaal hue minute ka ek hi jawab ho sakta hai.
- 0 matlab pass sahi hai; -1 matlab khatam.

> **Note:** Sirf do clock time se date pata nahi chalti, isliye 24 ghante se kam wala vaada hi jawab tay karta hai.

## Hal tak pahuncho

### Example 1: midnight ke thoda baad ka check

23:40 par 45 minute ka pass liya aur 00:15 par check hua. Time 1420 aur 15 minute hain. Fark -1405 hai, aur 1440 jodne par 35 milta hai. To 10 minute bache.

**Kyun ye example?** Yahan seedha ghatana negative ho jaata hai, aur laparwah program ke test me yahi case aksar chhoot jaata hai.

### Brute force

Clock ko b se c tak ek ek minute chalao aur gino. Ye sahi hai aur har check par zyada se zyada 1439 steps leta hai, stress test ke liye achha saathi.

### Optimal

Har time ko ghante gunah 60 plus minute padho. Istemaal hua time `(c - b + 1440) % 1440` hai. Agar wo `d` se bada nahi, to `d` me se ghata kar print karo, warna -1.

## Code likho

Input padho, `passLeft` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:waiting-room-pass-across-midni-run]]

Time complexity O(t) hai aur extra space O(t) hai.

Aam galti: C++, Java ya JavaScript me `(c - b) % 1440` likhna. Wahan negative number ka remainder negative hi rehta hai.

**Fark ka remainder lene se pehle modulus jodo.**
