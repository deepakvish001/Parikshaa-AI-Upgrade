## Samasya

**Post 1 se posts ka order aisa banao ki chali distance theek `d` ho.**

```text
Input   Output
7 19    1 7 2 6 5 3 4
```

Kam se kam 6 hai aur chahiye 19, yaani 13 extra. 7, 2 aur 6 par koodne se 5, 4 aur 3 milte hain, 1 bachta hai. Aakhri posts 5, 3, 4 ke order me jaakar wo kharch hota hai.

## Samasya samjho

- Post 1 pehle aana chahiye; ant kahin bhi ho.
- Kisi post ke paas se bina ruke nikalna allowed hai.
- Kai order sahi ho sakte hain.

> **Note:** Sabse chhota round n - 1 hai aur sabse lamba n(n-1)/2. Beech ka har number ban sakta hai.

## Hal tak pahuncho

### Example 1: ant me ek mod

n = 5 aur d = 6 lo, yaani 2 extra. 5 par kudna 3 dega, zyada hai. To 2 par jao, phir 5, 4, 3. Distances 1, 3, 1, 1 hain, total 6.

**Kyun ye example?** Isse aakhri step dikhta hai, jo poori kood se chhota extra kharch karta hai.

### Brute force

1 se shuru hone wala har order try karo. (n-1)! order hain, n = 10 ke aage bekaar.

### Optimal

Bache posts hamesha ek range hote hain aur tum uske ek sire ke theek bahar khade ho. Paas ki jagah door sire par kudne se size - 1 extra kilometre milte hain. Jab tak afford ho, karo. Bacha extra chhota ho jaaye to size - extra - 1 posts seedha chalo, phir door sire par kudo aur wapas aao: isse theek extra milta hai.

## Code likho

Input padho, `planRound` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ambulance-round-exact-distance-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: bacha extra kharch kiye bina kood rok dena, ya n(n-1)/2 32 bits me nikaalna.

**Maximum ko greedy se banao aur remainder ke liye ek flexible step bacha kar rakho.**
