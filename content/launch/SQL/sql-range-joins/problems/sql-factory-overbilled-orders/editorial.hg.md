## Samasya

**Woh orders nikalo jahan accept hue pieces se zyada ka bill bana hai.**

## Samasya samjho

- Order ki 0 ya zyada receipts aur 0 ya zyada invoices hoti hain.
- Receipts aur invoices aapas mein linked nahi hain.
- Bill wala par bina receipt ka order pakadna sabse zaroori hai.
- Gayab aur NULL quantities kuch nahi jodti.

## Hal tak pahuncho

`receipts` aur `invoices` ko ek saath order se join karne par har lot har invoice ke saath jud jaata hai. 2 lots aur 2 invoices se 4 rows banti hain, aur dono sums double ho jaate hain.

**Har child table ko alag se jodo, har order ki ek row, aur tabhi join karo.**

Isliye `received` aur `billed` dono `po_id` par group karte hain. Dono `LEFT JOIN` se judte hain, aur `COALESCE` gayab total ko 0 banata hai.

Sample 1 mein PO 102 ke 80 accept aur 90 bill hue hain, isliye woh 10 extra pieces ke saath aata hai.

**Kyun ye example?** Yeh seedha case hai, 1 lot aur 1 invoice wala.

> **Note:** `SUM(DISTINCT ...)` double hue join ko theek nahi karta. 50 ke 2 asli lots ek hi baar gine jaate.

## Code likho

Pehla tab join se pehle aggregate karta hai. Doosra dono tables ko `UNION ALL` se upar-neeche rakh kar ek hi baar sum karta hai.

[[code-tabs]]

## Jaancho aur seekho

2 barabar lots, ek lot ke kai invoices, bina receipt ke billed order aur credit note test karo.

> **Note:** Ek hi parent se 2 tables latki hon, to dono ko join karna lagbhag hamesha rows badhne ka ishara hai.

**Time complexity:** har child table ek baar padhi aur group hoti hai, `O(n log n)`, phir `po_id` se join aur sort hota hai.

**Common mistakes:** double join ke baad sum karna, use chhupane ke liye `DISTINCT` lagana, aur inner join jo bina receipt wale orders kho deta hai.
