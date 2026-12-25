## Samasya

**Har alag route aur stop pair ko ek baar, route order mein, kaise print karte hain?**

```text
Input          Output
4              12,lake
T1,12,market   12,market
T2,15,depot    15,depot
T3,12,market   pairs: 3
T4,12,lake
```

Chaar tickets se `12,market`, `15,depot`, `12,market` aur `12,lake` milte hain. Ek pair repeat hai, to teen pairs bachte hain, route 12, route 15 se pehle, aur `lake`, `market` se pehle.

## Samasya samjho

- Ticket number har line par alag hai, isliye use pehle hatana padta hai.
- Route number ki tarah compare hota hai, stop name text ki tarah.

> **Note:** do lines same pair tabhi hain jab route aur stop dono milein.

## Hal tak pahuncho

### Example 1: chhota roll

`T1,30,park`, `T2,4,park` aur `T3,30,park` lo. Cut karne ke baad `30,park`, `4,park`, `30,park` bachte hain. Route number se 4 pehle aata hai. Route 30 wali dono lines barabar hain, to ek hat jaati hai.

**Kyun ye example?** ismein repeat bhi hai, aur aise routes bhi jahan text order galat hota.

### Brute force

Ek loop dekhe hue pairs ki list rakh kar har naye ticket ko usse mila sakta hai. Hazaaron tickets aur pairs par ye bahut checking hai, aur list ko phir bhi sort karna padta hai.

### Optimal

`cut -d, -f2,3` doosri aur teesri field rakhta hai. `sort -t, -k1,1n -k2,2` pehle route ko number ki tarah, phir stop se order karta hai. `-u` ke saath `sort` barabar keys wale har group ki ek line print karta hai. Dono keys di hain, to line tabhi hatti hai jab poora pair repeat ho.

## Code likho

Input padho, `used_stops` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: `sort -t, -k1,1n -u` likhna, jo har route ka sirf ek stop rakhta hai.

**`-u` ke saath keys hi tay karti hain ki "same" ka matlab kya hai.**
