## Samasya

**Zyada se zyada chaar nearest-doori wale sawaalon me teeno couriers dhoondho.**

```text
Input       Output
20 4 9 17   4 9 17
```

Dono siron se 4 aur 17 pata chalte hain. Door 10 beech me hai aur jawab 1 deta hai, to teesra courier 9 ya 11 par hai. 9 poochne par 0 aata hai.

## Samasya samjho

- Jawab doori hai, disha nahi.
- Door `1` par disha pata hai: sab kuch daayin taraf hai.
- Doors ek billion door ho sakte hain, to search karna option nahi.

> **Note:** Jawab 0 ka matlab hai ki poochhe gaye door par courier khada hai.

## Hal tak pahuncho

### Example 1: ek chhota corridor

12 doors lo aur couriers 2, 3 aur 9 par. Door 1 ka jawab 1 hai, to pehla 2 par hai. Door 12 ka jawab 3 hai, to aakhri 9 par hai. Door 5 ka jawab 2 hai: teesra 3 ya 7 par hai. Door 3 ka jawab 0 hai, to wo 3 par hai.

**Kyun ye example?** Isse dono mirror doors dikhte hain aur ye ki ek sawaal unme se chun leta hai.

### Brute force

Teen zero milne tak har door par poocho. Isme ek billion tak sawaal lagte hain, aur ijazat sirf chaar ki hai.

### Optimal

`nearest(1)` pehla courier `a` deta hai, aur `nearest(n)` aakhri `c`. Unke beech ka `mid` lo. Beech wala courier `b` `a` aur `c` ke beech hai, to wo `mid` se baahar wale dono se zyada door kabhi nahi. Isliye `mid` ka jawab `d` theek usi ki doori hai, aur `b` ya `mid - d` hai ya `mid + d`. Sirf wahi candidates rakho jo `a` aur `c` ke strictly beech hain. Dono bachein to ek ko poocho.

## Code likho

Input padho, `findCouriers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:three-waiting-couriers-four-qu-run]]

Time complexity O(1), four questions hai aur extra space O(1) hai.

Aam galti: aisa mirror door poochna jo khud pehla courier hai. Wo 0 deta hai aur sahi jawab jaisa lagta hai.

**Wahan poocho jahan jawab ka matlab sirf ek ya do cheezein ho sake.**
