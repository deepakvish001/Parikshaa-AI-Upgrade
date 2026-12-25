## Samasya

**Woh van parcels list karo jo har tole hue bike parcel se bhaari hain.**

## Samasya samjho

Limit kahin likhi hui nahi hai. Yeh value hume usi table se nikalni hai: sabse bhaari bike parcel.

- Strictly zyada: barabar weight nahi ginte.
- Bina tole parcels ignore hote hain.

## Hal tak pahuncho

**Ek query se woh ek number nikalo, phir use `WHERE` ke andar lagao.** Jo subquery sirf ek value deti hai, use scalar subquery kehte hain.

Maan lo pehla bike parcel 500 g ka hai aur doosra bike parcel 12000 g ka. **Kyun ye example?** Andar wali query mein `MAX` na ho to SQLite sirf pehli row, 500, leta hai aur bahut saari vans paas ho jaati hain.

> **Note:** `WHERE` mein `weight_g > MAX(weight_g)` nahi likh sakte. Aggregate ko apni alag query chahiye.

`MAX` NULL values khud chhod deta hai. Koi tola hua bike parcel na ho to `MAX` NULL deta hai. NULL se comparison kabhi true nahi hota, to koi row nahi aati, jaisa maanga gaya hai.

## Code likho

Pehla tab subquery seedha condition mein rakhta hai. Doosra value ko CTE mein naam deta hai aur har row ke saath jodta hai.

[[code-tabs]]

## Jaancho aur seekho

Sample mein andar wali query 9000 deti hai. Van weights 12000 aur 15500 paas hote hain, 7000 nahi, aur bhaari wala pehle print hota hai.

> **Note:** Aadat se value ko `COALESCE(..., 0)` mein mat lapeto. Yahan isse "compare karne ko kuch nahi" ban jaata hai "sab kuch bhaari hai".

**Time complexity:** ek scan maximum dhoondhta hai, ek scan filter karta hai, phir matching rows sort hoti hain: worst case mein lagbhag `O(n log n)`. `(vehicle, weight_g)` par index ho to maximum bahut jaldi milta hai.
