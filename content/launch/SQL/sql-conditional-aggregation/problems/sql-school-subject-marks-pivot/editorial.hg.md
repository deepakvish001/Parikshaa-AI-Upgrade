## Samasya

**Har test ki ek row ko har student ki ek row banao, Maths, Science aur English ke alag column ke saath, aur missing subjects gino.**

## Samasya samjho

Output mein har `roll_no` ki ek row hai, to wahi group hai. Har subject column ko sirf apni rows dekhni hain.

> **Note:** "Marks nahi" aur "0 marks" alag cheezein hain. Pehla NULL hi rehna chahiye.

Retest ki wajah se subject dobara aa sakta hai, aur sabse acha score ginta hai.

## Hal tak pahuncho

Bharat lo: Maths 54, English 0, Science nahi. `CASE WHEN subject = 'Science' THEN score END` mein `ELSE` nahi hai, to baaki har row par NULL milta hai. `MAX` NULL ko chhod deta hai, aur kuch na bache to jawab NULL hota hai. Yahi missing mark hai.

**Kyun ye example?** Isme bina row wala subject aur asli 0 saath saath hain.

`MAX` sabse acha retest bhi chun leta hai. `SUM` saare attempts jod deta.

`missing` ke liye, SQLite mein `x IS NULL` 1 ya 0 deta hai, to teen ko jod do.

> **Note:** `WHERE` mein subject filter karoge to sirf Hindi wala student gayab ho jayega.

## Code likho

`roll_no` aur naam par group karo (do students ka naam same ho sakta hai), phir roll se sort karo. Doosra tab `FILTER` use karta hai aur score wale distinct subjects ginta hai.

[[code-tabs]]

## Jaancho aur seekho

Sirf absent rows wala student (teen NULL, `missing` 3), ek retest, aur same naam ke do students check karo.

**Time complexity:** `marks` ka ek scan, phir sorting se grouping, bina index ke `O(n log n)`; `(roll_no, student_name)` par index sort bacha sakta hai.

**Aam galtiyan:** cell ke liye `SUM`, `WHERE` mein filter, aur `missing` ke liye score ki jagah rows ginna.

**Rows ko column banana ho to har column ke liye ek aggregate ke andar ek `CASE`.**
