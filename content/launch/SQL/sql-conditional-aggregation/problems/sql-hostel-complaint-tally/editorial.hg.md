## Samasya

**Har block ke liye saari complaints, pending wali, aur pending water wali gino.**

Sample me block A 3, 2, 1 dikhata hai aur block B 3, 1, 1.

## Samasya samjho

> **Note:** Teen numbers hain, par unke peeche ki rows same nahi. `total` ko har row chahiye; baaki do ko sirf kuch.

- **Pending:** jo `'closed'` nahi, NULL status bhi.
- **Koi match nahi:** 0 dikhao.
- **Blocks:** complaint wala har block, chahe kuch pending na ho.

## Hal tak pahuncho

Ek block lo jisme ek closed fan complaint aur ek na dekhi gayi water complaint hai.

**Kyun ye example?** `WHERE status <> 'closed'` closed row hata dega, to `total` 1 batayega. Wo na dekhi gayi row bhi hata dega, kyunki `NULL <> 'closed'` sach nahi hai.

Isliye har row rakho aur condition ginti ke andar le jaao. `CASE` har row ko 1 ya 0 banata hai, aur `SUM` unhe jodta hai:

`SUM(CASE WHEN condition THEN 1 ELSE 0 END)`

> **Note:** `ELSE 0` chhod do to bina match wale block ko 0 ki jagah NULL milta hai.

## Code likho

`block` se group karo aur har number ke liye ek expression likho. Pending test me `OR` hai, isliye water condition jodne se pehle use brackets me rakho. Doosra tab closed rows ginkar ghatata hai, `COUNT` se, jo kuch match na ho to 0 deta hai.

[[code-tabs]]

## Jaancho aur seekho

Aisa block check karo jisme sab closed hai (pending 0), jisme water complaint nahi (0) aur jisme na dekhi gayi complaints hain.

**Time complexity:** ek scan aur grouping, lagbhag `O(n log n)`; `block` par index ho to sort nahi karna padta.

**Aam galtiyan:** status `WHERE` me filter karna; NULL bhoolna; closed water complaints ginna; `ELSE` chhodna.
