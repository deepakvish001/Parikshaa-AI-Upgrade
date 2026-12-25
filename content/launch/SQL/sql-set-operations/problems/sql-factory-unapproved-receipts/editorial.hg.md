## Samasya

**Wo supplier, part aur revision combinations dhoondo jo receive hue par approved nahi hain.**

## Samasya samjho

- Match 3 columns par ek saath hota hai.
- Sirf `status = 'approved'` wali rows ginti hain.
- Revision NULL ho sakti hai, aur yahan NULL ko NULL se match karna hai.

## Hal tak pahuncho

**Kyun ye example?** Bina revision wala part `(3, 'WSH-01', NULL)` approved hai aur waise hi receive hua. Ye report nahi hona chahiye.

`a.revision = r.revision` wala `NOT EXISTS` yahan fail hota hai, kyunki `NULL = NULL` true nahi hota. Part unapproved dikhta hai.

Kaam hai "ek list ki wo rows jo doosri mein nahi". **Yahi `EXCEPT` hai, aur `EXCEPT` do NULLs ko barabar maanta hai.** Ye har row ek hi baar deta hai.

> **Note:** Set operators poori rows compare karte hain aur NULL ko NULL ke barabar maante hain. `=` operator aisa nahi karta. SQLite ka `IS` karta hai.

## Code likho

`receipts` se 3 columns lo, approved rows ke wahi 3 columns ghata do, aur result ko order karo. `status` ka filter sirf doosri query par lagta hai. Doosra tab `IS` ke saath `NOT EXISTS` use karta hai, aur use `DISTINCT` chahiye.

[[code-tabs]]

## Jaancho aur seekho

Pehle sample mein 5 distinct received rows hain. Approved list unmein se 3 hata deti hai: `(1, 'GSK-10', 'A')`, `(1, 'BLT-08', 'B')` aur `(2, 'GSK-10', 'A')`. Bachte hain `(1, 'PIN-02', NULL)` aur `(2, 'BLT-08', 'B')`.

**Time complexity:** dono lists ek baar scan hoti hain aur compare karne ke liye sort ya index hoti hain, `a` approvals aur `r` receipts ke liye lagbhag `O((a + r) log(a + r))`.

> **Note:** Kisi NULL ho sakne wale column par `=` lagane se pehle poochho ki NULL ko kisse match karna chahiye.
