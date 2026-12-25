## Samasya

**Racks aise lo aur lautao ki saare parcels sabse kam total kharche me rahein.**

```text
Input   Output
3 2 5   24
1 3
5 7
20 21
```

Parcels 5 din rack use karte hain, kiraya 10. Ek delivery 5 ki. Chhoti khaali avadhi me rack rakhna theek hai (4), lambi me nahi (5). Total 24.

## Samasya samjho

- Din t par khaali hua rack din t par aane wale parcel ko mil sakta hai.
- Jin dino rack use hota hai wo har plan me dene padte hain.
- Khaali avadhi ka kharcha uske kiraye aur ek delivery me se chhota hai.

> **Note:** Total 4 * 10^17 paar kar sakta hai, to 64-bit numbers lo.

## Hal tak pahuncho

### Example 1: ek ke andar ek

R = 1, F = 5 aur parcels 0 se 10, 2 se 4 aur 7 se 8 lo, phir ek 30 se 31. Use wale din 14 ke. Do racks aate hain, 10. Din 4 par khaali hua rack din 7 tak 3 din rukta hai, 3 rupaye. Din 30 par sabse haal ka khaali rack din 10 ka hai, gap 20, to delivery 5. Total 32.

**Kyun ye example?** Isme rakhne layak chhota gap aur lautane layak lamba gap dono dikhte hain.

### Brute force

Do event dino ke beech ke har tukde aur rakhe racks ki har ginti ke liye best kharcha rakho, pichhli har ginti aazma kar. 40000 parcels par ye bahut slow hai.

### Optimal

Pehla rack, doosra rack aise socho: rack number j tab chahiye jab kam se kam j parcels andar hon. Uske har gap ka kharcha min(gap * R, F) hai, baaki se alag. Ginti ghatne par sabse bade number wale racks khaali hote hain; badhne par wahi pehle chahiye. Yaani last in, first out. Dino par sweep karo, khaali racks stack par rakho, aur har reuse ki keemat jodo.

## Code likho

Input padho, `cheapestRacks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hired-racks-keep-or-return-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: parcel ko sabse purana khaali rack dena. Isse chhote gap barbaad hote hain.

**Badalti ginti ko levels me todo, phir har level par har gap ek simple haan ya na hai.**
