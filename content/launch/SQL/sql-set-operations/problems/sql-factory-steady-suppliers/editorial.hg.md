## Samasya

**Un suppliers ki list do jinhone January, February aur March 2028 teeno mein accepted material diya.**

## Samasya samjho

- "Har 3 mahine mein" mahino par AND hai, OR nahi.
- Ek supplier ki ek mahine mein kai deliveries ho sakti hain.
- Sirf `accepted_qty > 0` ginta hai. NULL ye test khud hi fail karta hai.

> **Note:** `WHERE month IN (1, 2, 3)` ka matlab hai inmein se koi bhi mahina. Ye "saare mahine" nahi bol sakta.

## Hal tak pahuncho

**Kyun ye example?** Jis supplier ki January mein 3 deliveries hain uski 3 rows hain par sirf 1 mahina. Rows ginoge to badge galat mil jaayega.

Lists mein socho: January mein kisne diya, February mein kisne, March mein kisne. **Answer wo ids hain jo teeno 3 lists mein hain, aur yahi `INTERSECT` hai.** Ye repeats khud hata deta hai.

`supplier_id` par intersect karo, `name` par kabhi nahi: do suppliers ka naam same ho sakta hai.

## Code likho

Har list ek `SELECT` hai jiski date range mahine ke pehle din se agle mahine ke pehle din se pehle tak hai. Isse 29 February bina din gine sambhal jaata hai. Names `suppliers` se `IN` ke saath aate hain. Doosra tab distinct months ginta hai.

[[code-tabs]]

## Jaancho aur seekho

Pehle sample mein lists {1, 2, 3, 4}, {1, 4} aur {1, 2, 3, 4} hain. Common ids 1 aur 4 hain.

**Time complexity:** `deliveries` ke 3 scans, sorted lists banane aur compare karne mein lagbhag `O(n log n)`, aur aakhri sort. `delivered_on` par index har scan chhota kar dega.

> **Note:** Half-open date ranges (`>=` start, `<` agla start) mein ye yaad rakhne ki zarurat nahi ki mahina kitna lamba hai.
