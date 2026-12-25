## Samasya

**31 December 2026 ke bills ki ginti aur unse aaya paisa batao.**

Sample me teen bills par wo tareekh hai: 80, 45 + 5 aur 120 + 10. Jawab 3 aur 260 hai.

## Samasya samjho

`WHERE` pehle din chunta hai, aur phir aggregates sirf un rows par chalte hain.

> **Note:** NULL plus koi number NULL hota hai. `SUM` NULL values chhod deta hai, aur jodne ko ek bhi value na ho to NULL lautata hai, 0 nahi.

Yaani do alag khaali jagah bharni hain: bina fee wala bill, aur bina bill wala din.

## Hal tak pahuncho

80 ka ek bill lo jiski fee NULL hai.

**Kyun ye example?** Seedha jodne par `80 + NULL` banta hai, jo NULL hai, aur khane ka paisa chupchap total se gayab ho jaata hai.

`COALESCE(packing_fee, 0)` gayab fee ko 0 banata hai, to bill 80 ka hua. Ab bina bill wala din lo. `COUNT(*)` pehle se 0 kehta hai, par `SUM` NULL kehta hai, isliye poore sum ke bahar ek aur `COALESCE` lagta hai.

## Code likho

Pehla tab har bill me khana aur fee jodta hai. Doosra dono columns ka alag sum karta hai. Wahan har `SUM` ko apna `COALESCE` chahiye, kyunki bina parcel wale din bills hote hue bhi fee ka sum NULL hota hai.

[[code-tabs]]

## Jaancho aur seekho

Aisa din try karo jisme ek bhi parcel nahi, aur aisi table jisme sirf doosre dino ke bills hain. Ye bhi check karo ki 1 January nahi gina gaya.

**Time complexity:** `n` rows ka ek scan, `O(n)`; `sold_on` par index ho to sirf us din ki rows padhi jaayengi.

**Aam galtiyan:** bahar wala `COALESCE` bhoolna; do sums jod kar sirf result bachana; ek din ke liye `>=` lagana.

**Hamesha poochho ki ek value gayab ho to kya hoga, aur ek bhi row na ho to kya hoga.**
