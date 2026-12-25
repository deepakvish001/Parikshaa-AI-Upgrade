## Samasya

**Wo students dikhao jinhone kam se kam 3 test likhe aur kabhi 60 se kam nahi laaye, unke test ki ginti aur sabse kam mark ke saath.**

Sample me sirf Aman qualify karta hai: teen test, sabse kam 65.

## Samasya samjho

> **Note:** "Har baar" wali baat asal me sabse kharab case ki baat hai. Sabse chhota mark 60 ya zyada hai to saare marks utne ya usse zyada hain.

- **Student kaun hai?** Ek `roll_no`. Naam repeat ho sakte hain.
- **Absent test:** `marks` NULL hai. Na wo likha hua hai, na zero.
- **Order:** sabse achha lowest mark pehle, phir roll number.

## Hal tak pahuncho

Bharti ko lo: 95, 42, 90. Average 75 se upar hai, phir bhi ek test kharab gaya.

**Kyun ye example?** Isse dikhta hai ki `AVG` galat tool hai, aur pehle rows filter karna khatarnaak: `WHERE marks >= 60` 42 ko chhupa dega aur do saaf marks bachenge. Ek aur achha test hota to wo nikal jaati.

Isliye pehle student ka sab kuch group karo, phir group ko parkho. `MIN(marks)` sabse kharab mark deta hai, aur `COUNT(marks)` sirf likhe hue test ginta hai, kyunki aggregates NULL chhod dete hain.

> **Note:** `WHERE` grouping se pehle rows chunta hai. `HAVING` grouping ke baad groups chunta hai.

## Code likho

`roll_no` aur `student` se group karo, dono rules `HAVING` me rakho, aur sort karo. Doosra tab pehle absent rows hatata hai (safe hai, wo kabhi ginti me nahi) aur 60 se kam wale marks zero maangta hai.

[[code-tabs]]

## Jaancho aur seekho

Kinare check karo: theek 60 aur theek 3 test dono chalte hain. Jo har test me absent tha uski ginti 0 hai, wo bahar. Neha naam ke do students alag rehte hain.

**Time complexity:** ek scan aur grouping, lagbhag `O(n log n)`, saath me chune hue students ki sorting.

**Aam galtiyan:** `COUNT(*)`, jo absent ko bhi ginta hai; kam marks `WHERE` me filter karna; sirf naam se group karna.
