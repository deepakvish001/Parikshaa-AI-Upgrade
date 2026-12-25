## Samasya

**Har bank entry print karo, aur saath me account ka wo balance jo us din ke band hone par tha.**

## Samasya samjho

Ye entry ke turant baad ka balance nahi hai. Ek din me teen entries hain to teeno lines par ek hi number dikhega.

> **Note:** Debit bhi positive `amount` me store hota hai. Jodne se pehle `CASE` se sign badlo.

## Hal tak pahuncho

**Kyun ye example?** Account me 5000 hain aur ek hi din 1200 aur 500 ke do debit hain. Dono lines par 3300 dikhna chahiye, 3800 aur phir 3300 nahi.

Har account ka aisa sum chahiye jo **current date ki aakhri row** par ruke. `ROWS` line-by-line ginta hai, isliye neeche ki lines nahi dekh sakta. `RANGE` value se ginta hai: `ORDER BY txn_date` ke saath ek date ki saari rows peers hain, aur `CURRENT ROW` tak ka frame un sabko le leta hai.

> **Note:** Window order me `txn_id` jodna saaf lagta hai, par isse har row unique ho jaati hai. Phir peers nahi bachte, aur number galat aata hai.

## Code likho

Pehla tab wahi frame seedha use karta hai. Dusra pehle har din ka total nikalta hai, dino par sum rakhta hai, aur use entries se wapas join karta hai.

[[code-tabs]]

## Jaancho aur seekho

Kisi account ke daily change 5000, -1700 aur -4000 hon to balance 5000, 3300 aur -700 bante hain. Dusre account ke number alag rehte hain.

**Time complexity:** window ke liye sort `O(N log N)` leta hai. Dusra tareeka group karne ke liye ek scan bhi karta hai aur account aur date par join karta hai.

Common galtiyan: `ROWS` lagana, har month naye sire se shuru karna, aur `PARTITION BY account_no` bhool jaana.

Tied rows hamesha bug nahi hoti. Pehle tay karo ki sawaal **line** ke baare me hai ya **din** ke, phir frame chuno.
