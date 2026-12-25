## Samasya

**Wo students dhundo jinhone November 2026 mein kam se kam 3 meals skip kiye, aur khane se zyada baar skip kiya.**

## Samasya samjho

Har student ki ek row, to `roll_no` par group karo. Date ek akeli row ki baat hai, isliye `WHERE` mein. Dono tests poore group ke hain, isliye `HAVING` mein.

> **Note:** `'leave'` aur NULL skip nahi hain. "Khana nahi khaya" aur "skip kiya" alag cheezein hain.

## Hal tak pahuncho

Jis student ke 3 skipped aur 3 eaten meals hain, uske skips kaafi hain, par khaye hue meals se zyada nahi, to wo bahar rahega.

**Kyun ye example?** Ye `>` aur `>=` ka fark dikhata hai.

Group ke andar ek tarah ki rows ginne ke liye unke liye 1 aur baaki ke liye 0 jodo: `SUM(CASE WHEN status = 'skipped' THEN 1 ELSE 0 END)`. Doosra sum `'ate'` ginta hai. Ab `HAVING` mein dono compare karo.

> **Note:** `WHERE status = 'skipped'` eaten rows ko phenk deta, aur compare karne ko kuch na bachta.

## Code likho

Mahine ko poori date range se filter karo, taaki doosra saal na ghuse. Doosra tab bina `ELSE` wale `CASE` par `COUNT` lagata hai, jo sirf matching rows ginta hai.

[[code-tabs]]

## Jaancho aur seekho

November ka pehla aur aakhri din, doosre saal ka November, aur hamesha leave wala student try karo.

**Time complexity:** `mess_log` ka ek scan aur group ke liye sort, `O(n log n)`; `meal_date` par index scan ko us mahine tak rakhta hai.

**Aam galtiyan:** har wo row ginna jo `'ate'` nahi, "zyada" ke liye `>=`, aur sirf mahine ka number check karna.

**Row ke tests `WHERE` mein; counts ke tests `HAVING` mein.**
