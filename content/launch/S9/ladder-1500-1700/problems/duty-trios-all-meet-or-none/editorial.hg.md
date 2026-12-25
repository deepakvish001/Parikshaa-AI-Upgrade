## Samasya

**Wo tikdiyan gino jisme sab jodiyan ek doosre ko jaanti hain ya koi nahi.**

```text
Input   Output
5       4
1 3
3 5
6 8
7 9
10 12
```

Sample 1 me drivers 1, 2, 3 aur 4 ek ek ko jaante hain, aur driver 5 kisi ko nahi. Mixed corners 3 + 3 + 3 + 3 = 12 hain, to 10 me se 6 tikdiyan unfair.

## Samasya samjho

- "Jaanna" matlab dono duty ranges ek minute share karein, ends shaamil.
- Fair matlab teeno jodiyan ya ek bhi nahi.
- Sirf ye matter karega ki har driver kitno ko jaanta hai.

> **Note:** Do ranges tabhi alag hain jab ek, doosre ke shuru hone se pehle khatam ho.

## Hal tak pahuncho

### Example 1: teen ki chain aur ek akela

Duties 1-4, 4-6, 6-8, 10-11 lo. Jaan pehchaan 1, 2, 1, 0 hai. Mixed corners: 1*2 + 2*1 + 1*2 + 0 = 6, to 3 tikdiyan unfair aur 4 - 3 = 1 fair: drivers 1, 3 aur 4.

**Kyun ye example?** Ek hi fair tikdi "koi nahi jaanta" wali hai, jo aasani se bhool jaati hai.

### Brute force

Saari tikdiyan check karo. 45000 drivers par bhi ye karib 10^13 hain.

### Optimal

Unfair tikdiyan gino. Aisi tikdi me ek ya do jaan pehchaan wali jodiyan hoti hain. Dono cases me theek do drivers ko andar ek jaanne wala aur ek anjaan milta hai. To sab drivers par d * (n - 1 - d) jodne se har unfair tikdi do baar ginti hai. d = n - 1 minus wo jo uske shuru se pehle khatam hote hain aur jo khatam ke baad shuru hote hain; dono sorted arrays me binary search se.

## Code likho

Input padho, `fairTrios` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:duty-trios-all-meet-or-none-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sirf chhoone wali ranges ko alag maan lena.

**Mixed corners ginne se tikdi wala sawaal har bande ka ek number ban jaata hai.**
