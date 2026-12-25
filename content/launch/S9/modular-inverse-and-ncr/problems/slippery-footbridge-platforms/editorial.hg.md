## Samasya

**Platform l se platform r par pehli baar pahunchne ke expected minute nikaalo.**

```text
Input   Output
4 4     10
1 2     5
1 2     0
1 1     2
1 2
0 4
1 3
2 2
0 1
```

Bridge 0 par chance 1/2 hai, to `e[0] = 2`. Bridge 1 par `e[1] = 2 + 2 = 4`. Pakka bridge 1 deta hai, aur aakhri 3.

## Samasya samjho

- Har koshish 1 minute leti hai, chale ya na chale.
- Fail koshish use ek platform peeche le jaati hai, platform 0 ko chhodkar.
- Sawaalon se chances nahi badalte.

> **Note:** Har `a[i]` positive aur modulus se chhota hai, to `a[i]` ka inverse hota hai.

## Hal tak pahuncho

### Example 1: ek tihaai chance wale do bridges

e[0] = 3. e[1] = (3 + 2 * 3) / 1 = 9. 0 se 2 ka expected time 12 hai, aur 1 se 2 ka 9.

**Kyun ye example?** Isse dikhta hai ki doosre bridge par fail hona pehla bridge dobara karwata hai.

### Brute force

Har platform ki equation likho aur har sawaal ke liye system hal karo. Kuch platforms ke baad ye bahut slow hai.

### Optimal

Platforms ek-ek karke hi paar hote hain, to `time(l, r) = e[l] + ... + e[r-1]`. `e[i]` ke liye pehli koshish dekho: 1 minute, aur fail ho to wapas aane me `e[i-1]` aur phir dobara `e[i]`. To `e[i] = 1 + (1-p)(e[i-1] + e[i])`. Hal karne par `e[i] = (b + (b-a) e[i-1]) / a`. Prefix sums rakho aur ghatao.

## Code likho

Input padho, `walkTimes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:slippery-footbridge-platforms-run]]

Time complexity O(n log p + q) hai aur extra space O(n) hai.

Aam galti: right side ka `e[i]` bhool jaana, aur `e[i] = 1 + (1-p) e[i-1]` likhna.

**Lambi chaal ko pehli-baar-pahunchne wale tukdon me todo, aur har tukda sirf pichhle par tika hai.**
