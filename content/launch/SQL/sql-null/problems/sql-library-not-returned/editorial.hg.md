## Samasya

**1 December 2026 ko jo overdue kitaabein abhi bahar hain unki list do, sabse purani due date pehle.**

## Samasya samjho

"Wapas nahi aayi" ek missing value ki tarah store hota hai: `returned_on` NULL hai. NULL ka matlab "koi value nahi", isliye wo kisi ke barabar nahi hota, doosre NULL ke bhi nahi.

> **Note:** `returned_on = NULL` har row ke liye "unknown" deta hai, aur `WHERE` sirf sach wali rows rakhta hai. Result hamesha khaali aata hai, bina kisi error ke.

## Hal tak pahuncho

Missing value ka test `IS NULL` hai. Doosri condition `due_on < '2026-12-01'` hai, jo usi din due kitaabon ko bahar rakhti hai.

**Kyun ye example?** Teen hafte der se lauti kitaab kabhi overdue thi, par ab wapas aa chuki hai, isliye `IS NULL` use sahi hata deta hai.

## Code likho

Doosra tab `COALESCE` se NULL ko ek marker shabd se badalta hai, phir compare karta hai. `IS NULL` zyada saaf tareeka hai.

[[code-tabs]]

## Jaancho aur seekho

Pehle sample mein loan 1 aur 3 bachte hain. Loan 2 ki return date hai aur loan 4 baad mein due hai.

**Time complexity:** `n` loans par ek pass, `O(n)`, phir `k` results ko date aur id se sort karne ke liye `O(k log k)`. `due_on` par index dono ko kam kar sakta hai.

**Aam galtiyan:** `= NULL`, `<` ki jagah `<=`, der se lauti kitaab ko open maanna, aur `loan_id` se sort karna.

**"Kya ye missing hai?" `IS NULL` se poochho, `=` se kabhi nahi.**
