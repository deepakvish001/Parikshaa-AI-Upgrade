## Samasya

**Alag companies ke wo couriers ke pairs gino jo saath andar hote hain.**

```text
Input   Output
4       3
1 5 1
2 6 2
4 8 1
7 9 3
```

Courier 2 aata hai to courier 1 milta hai, jo rival hai. Courier 3 ko 1 aur 2 milte hain, aur sirf 2 rival hai. Courier 4 ko courier 3 milta hai, rival. Total 3.

## Samasya samjho

- `c_i` sirf company ka number hai; uske bade ya chhote hone ka matlab nahi.
- Pair ek hi baar ginte hain, chahe dono kitni der saath rahein.
- Sirf chhoone wali visits nahi milti.

> **Note:** Same minute par aane wale couriers milte hain, aur sweep aise pair ko ek baar ginta hai, doosre wale ko handle karte waqt.

## Hal tak pahuncho

### Example 1: ek company jo wapas aati hai

(0, 2, company 1), (1, 5, company 2) aur (3, 6, company 1) lo. Minute 1 par company 2 ke courier ko ek rival milta hai. Minute 2 par pehla courier jaata hai. Minute 3 par company 1 ko company 2 ka ek courier milta hai. Jawab 2.

**Kyun ye example?** Company 1 jaati hai aur lautti hai, to uski ginti ghatni aur phir badhni chahiye.

### Brute force

Har pair ki company aur shared time check karo. 40000 couriers par ye karib 800 million pairs hain.

### Optimal

Har milne wala pair theek tab dikhta hai jab baad wala aata hai, kyunki pehle wala tab bhi andar hota hai. To entry par naye pairs hain: andar ke saare couriers, minus apni company wale. Ek total aur har company ka ek counter rakho. Barabar minute par leave pehle sort karo, taaki darwaze wala courier na gine.

## Code likho

Input padho, `rivalPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rival-company-couriers-who-met-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sirf total rakhna aur aakhir me company ke size se same-company pairs hataana. Ek company ke couriers ek hi time par hon, ye zaroori nahi.

**Har pair ko ek baar gino, us moment par jab wo banta hai.**
