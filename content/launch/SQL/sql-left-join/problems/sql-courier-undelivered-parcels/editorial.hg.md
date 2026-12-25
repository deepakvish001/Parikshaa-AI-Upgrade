## Samasya

**Woh live parcels list karo jinka koi delivered scan nahi hai.**

## Samasya samjho

Hum kuch **gayab** dhoondh rahe hain. `WHERE` sirf maujood rows ko test kar sakta hai, to pehle gayab match ko dikhne layak banate hain.

## Hal tak pahuncho

**Main idea: sirf delivered scans ko `LEFT JOIN` karo, phir woh parcels rakho jinse kuch nahi juda.**

Ek chhota case: parcel ka pickup scan, failed scan aur phir delivered scan hai. **Kyun ye example?** Agar saare scans join karke woh rows rakhein jo `'delivered'` nahi hain, to pickup row bach jaati hai aur parcel galti se list ho jaata hai. Type `ON` ke andar ho to sirf delivered scan match kar sakta hai, to parcel ko match milta hai aur woh bahar ho jaata hai.

No match test karne ke liye `s.scan_id IS NULL` dekho. Asli row mein primary key kabhi NULL nahi hoti.

> **Note:** `received_by` par test mat karo. Asli delivery mein bhi woh khaali ho sakta hai.

## Code likho

Join karo, cancelled parcels `WHERE` mein hatao, phir sort karo. Doosre tab ka `NOT EXISTS` yahi baat seedhe kehta hai.

[[code-tabs]]

## Jaancho aur seekho

Sample mein parcel 1 deliver ho gaya, to bahar hai. Parcel 2 sirf failed hua, aur parcel 3 kabhi scan nahi hua, to dono rehte hain. Parcel 4 cancelled hai.

**Time complexity:** `scans.parcel_id` par index ho to har parcel ke liye ek lookup, lagbhag `O(P log S)`, plus sorting.

> **Note:** Yahan `NOT IN` risky hai. Subquery mein ek NULL `parcel_id` ho to woh koi row return nahi karta.

**Common mistakes:** "no match" ke liye nullable column test karna, scan type ko join ke baad filter karna, aur NULL wale column par `NOT IN`.
