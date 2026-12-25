## Samasya

**Ek rectangle ki wo tiles gino jahan do step lengths wali trolley pahunch sakti hai.**

```text
Input     Output
2         12
3 6 9 6   3
3 3 7 5
```

Steps 3 aur 6 ka gcd 3 hai aur reduced steps 1 aur 2 ka sum odd hai, to saare 4 guna 3 multiples ginti me hain: 12. Steps 3 aur 3 ke reduced steps 1 aur 1 hain, to 3 guna 2 points ke aadhe: 3.

## Samasya samjho

- Dono step lengths kisi bhi direction me lag sakti hain.
- Yard bina khatam hue hai, to deewar kabhi nahi rokti.
- Shed sirf ye batata hai ki kahan ginna hai.

> **Note:** Jawab 10^18 ke paas ja sakta hai. 64 bits me aa jaata hai, aur JavaScript me `BigInt` chahiye.

## Hal tak pahuncho

### Example 1: steps 2 aur 6

gcd 2 hai, to sirf even x aur y. Reduced steps 1 aur 3 dono odd hain, to (x + y)/2 even. W = 4 aur H = 2 wale shed me grid points 3 columns aur 2 rows hain, aur 6 ka aadha 3: (0,0), (2,2) aur (4,0).

**Kyun ye example?** Yahan dono niyam ek saath lagte hain.

### Brute force

Asli moves se tiles ghoomo. Shed me 10^18 tak tiles ho sakti hain.

### Optimal

Har move x ko g ke multiple se badalta hai, y ko bhi, to dono g ke multiples rehte hain. Sab kuch g se divide karo. Ab a aur b dono odd hon to move x + y ko even number se badalta hai. Bas yahi niyam hain: moves jod kar (2a, 0) aur (0, 2b) jaise steps bante hain, aur coprime a aur b se niyam maanne wala har point ban jaata hai. Multiples ki grid gino, ya uska aadha upar round karke.

## Code likho

Input padho, `countTiles` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:parcel-trolley-reachable-tiles-run]]

Time complexity O(t · log(max(a, b))) hai aur extra space O(1) hai.

Aam galti: g se divide kiye bina `a + b` ki parity dekhna.

**Pehle gcd se divide karo, phir rang dekho.**
