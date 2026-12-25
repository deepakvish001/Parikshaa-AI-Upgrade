## Samasya

**Runners ki saari jodiyon ke beech ke poore laps jodo.**

```text
Input              Output
4 400              12
1800 100 950 950
```

Sorted distances 100, 950, 950, 1800 se jodiyon ki values 2, 2, 4, 0, 2 aur 2 aati hain, jinka jod 12 hai.

## Samasya samjho

- Sirf do distances ka fark matter karta hai.
- Lap ka adhoora hissa har jodi ke liye alag se hata diya jata hai.
- Ek hi runner ho to jawab 0 hai.

> **Note:** Fark ko neeche round karna aur dono rounded values ko ghatana ek baat nahi hai.

## Hal tak pahuncho

### Example 1: ek jodi jisme aage wale ka bacha hissa chhota hai

L = 10 aur distances 9 aur 11 lo. Poore laps 0 aur 1 hain, to fark 1 hua. Par wo sirf 2 metres door hain, yaani 0 laps. Bacha hissa 1, 9 se chhota hai, to ek lap wapas lena padega.

**Kyun ye example?** Ye dikhata hai ki seedha ghatana theek kab galat hota hai.

### Brute force

Har jodi par floor(|d[i] - d[j]| / L) jodo. 80000 runners par lagbhag 3.2 billion jodiyan hain, bahut slow.

### Optimal

d = q L + r likho jahan 0 <= r < L. a <= b ke liye value qb - qa hai, aur rb < ra ho to 1 ghatao. Sort ke baad pehla hissa seen * q minus pehle wale q ka jod hai. Doosra hissa un pehle wale runners ki ginti hai jinka remainder strictly bada hai, jise compressed remainders par Fenwick tree ginta hai.

## Code likho

Input padho, `totalLaps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:full-laps-between-every-pair-o-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Barabar remainders ko inversion ginna, ya seen * q ko 32 bits me overflow hone dena.

**Fark ka floor, floors ka fark hota hai, bas ek correction ke saath.**
