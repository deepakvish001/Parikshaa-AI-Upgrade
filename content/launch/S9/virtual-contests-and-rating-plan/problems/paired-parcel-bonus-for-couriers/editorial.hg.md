## Samasya

**Har parcel uske do couriers me se ek ko aise do ki zyada se zyada couriers ke paas even ginti ho.**

```text
Input   Output
3 3     2
1 2
2 3
1 3
```

Teeno parcels teeno couriers ko jodte hain. Teen odd hai, to koi to odd rahega, aur ek odd courier kaafi hai.

## Samasya samjho

- Har parcel couriers `a[j]` aur `b[j]` ke beech ek link hai.
- Courier chunne se sirf usi ek courier ki parity badalti hai.
- Jo groups jude nahi, wo ek doosre se azaad hain.

> **Note:** Jawab ke liye asli baantwara nahi chahiye, sirf groups aur unke parcels ki ginti.

## Hal tak pahuncho

### Example 1: do alag akele parcels

4 couriers lo aur parcels (1, 2) aur (3, 4). Total 2 hai, jo even hai, lekin har group me 1 parcel hai, to har group me ek courier odd rahega. Jawab 2 hai, 4 nahi.

**Kyun ye example?** Isse dikhta hai ki sirf total kaafi nahi; har group check karna padta hai.

### Brute force

Har parcel ke dono choices try karo, 2^m baantware. 60000 parcels ke liye naamumkin.

### Optimal

Ek group me odd ginti walon ka sum uske parcels ki parity jitna hota hai, to odd group me kam se kam ek courier odd rahega. Ye seema mil bhi jaati hai: ek spanning tree lo, baaki parcels kaise bhi baanto, phir tree ko leaves se upar sambhalo. Har courier parent wala parcel khud leta hai ya aage deta hai taaki even ho jaaye. Sirf root odd reh sakta hai. To union-find se groups nikaalo aur n me se odd parcels wale groups ghatao.

## Code likho

Input padho, `happyCouriers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:paired-parcel-bonus-for-courie-run]]

Time complexity O((n + m) · α) hai aur extra space O(n) hai.

Aam galti: parcels ki jagah couriers ki odd ginti wale groups ginna.

**Parity har group ki tay hai, aur spanning tree baaki sabko theek kar deta hai.**
