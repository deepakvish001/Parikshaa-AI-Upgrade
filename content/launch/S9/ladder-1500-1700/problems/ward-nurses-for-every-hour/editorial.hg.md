## Samasya

**Kam se kam nurses bulao taaki ghante `h` me kam se kam `need[h]` hon.**

```text
Input       Output
5 5         4
1 2 1 3 1
1 2
1 4
2 3
4 5
3 5
```

Ghante 1 me 4 tak rukne wali nurse aati hai. Ghante 2 me 3 tak rukne wali. Ghante 4 ko 3 chahiye, to 5 tak rukne wali do aati hain, kul 4 nurses.

## Samasya samjho

- Bulaayi gayi nurse apne poore block me rukti hai.
- Kisi ghante me zaroorat se zyada nurses theek hain.
- `-1` matlab saari nurses bhi kaafi nahi.

> **Note:** Left ke ghante pehle se cover hain, to nayi nurse se sirf right ke ghanton ko faayda ho sakta hai.

## Hal tak pahuncho

### Example 1: ek saath shuru hone wale do block

need 1, 1, 1 aur blocks 1-1, 1-3, 2-3 lo. Ghante 1 me 1-3 chuno, 1-1 nahi. Wo teeno ghante cover karta hai, to jawab 1 hai.

**Kyun ye example?** Jaldi khatam hone wala block saaf lagta hai par aage ke ghante kam chhod deta hai.

### Brute force

Nurses ke saare sets try karo. 40000 nurses par 2 ki power 40000 sets hain.

### Optimal

Ghanta ghanta chalo. Abhi shuru hone wale blocks ko aakhri ghante ke hisaab se max-heap me daalo. Jab tak ghanta kam ho, upar wala lo, gino, aur note karo ki wo apne aakhri ghante ke baad jaata hai. Heap khali ho ya upar wala block khatam ho chuka ho to -1. Sabse door end chunna safe hai: kisi aur choice ko isse badalne par aage ka koi ghanta nahi bigadta.

## Code likho

Input padho, `fewestNurses` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ward-nurses-for-every-hour-run]]

Time complexity O((n + m) log n) hai aur extra space O(n + m) hai.

Aam galti: sabse jaldi khatam hone wala block chunna, ya beet chuka block use karna.

**Jab abhi kisi ko chunna hi hai, to use chuno jo sabse der tak kaam aaye.**
