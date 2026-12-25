## Samasya

**Har van ke liye uski apni sabse nayi date ki saari valid entries return karo.**

## Samasya samjho

"Latest" har van ke liye alag hai. Pehle date dhoondhte hain, phir poori rows laate hain.

- Void entries na date tay karein, na print hon.
- `log_id` se pata nahi chalta ki kaunsa fill naya hai.

## Hal tak pahuncho

**Subquery pairs ki list, `(van_no, latest date)`, de sakti hai, aur `IN` 2 columns ek saath match kar sakta hai.**

Maan lo V1 ne 14 aur 18 December ko fuel bharwaya, aur V2 ne aakhri baar 14 December ko. **Kyun ye example?** Latest dates ki list 18 aur 14 hai. Sirf `log_date` test karein to V1 ki 14 December wali purani entry ghus aati hai. Pair `(van_no, log_date)` test karne se woh rukti hai.

> **Note:** Void filter do baar chahiye. Andar woh sahi date chunta hai. Bahar woh usi date wali void rows hatata hai.

## Code likho

Pehla tab pair ko grouped subquery se compare karta hai. Doosra usi grouped result ko table ki tarah join karta hai.

[[code-tabs]]

## Jaancho aur seekho

Sample mein list (V1, 8 December) aur (V2, 8 December) hai. Entries 3 aur 5 V1 se match karti hain, aur entry 4 V2 se.

> **Note:** `SELECT van_no, log_id, MAX(log_date) ... GROUP BY van_no` har van ki sirf 1 row deta hai, to ek hi din ki 2 entries nahi dikha sakta.

**Time complexity:** latest dates ke liye ek scan aur grouping, match ke liye ek scan, phir sort: lagbhag `O(n log n)`. `(van_no, log_date)` par index grouping aur lookup dono mein madad karta hai.
