## Samasya

**Wo items report karo jinka stock, received minus dispatched, reorder level se neeche hai.**

## Samasya samjho

Report item list se chalti hai: jis item me koi movement nahi uska stock 0 hai aur wo bhi low ho sakta hai. Bina gini quantity kuch nahi jodti.

> **Note:** Ek hi parent se do one-to-many tables join karo to wo ek doosre ko multiply karte hain. Ise fan-out kehte hain.

## Hal tak pahuncho

Ek item lo jisme 10 ke 3 receipts aur 8 ke 3 dispatches hain. **Kyun ye example?** Asli stock 30 − 24 = 6 hai. Seedha double join 3 × 3 = 9 rows banata hai, to har receipt 3 baar aur har dispatch 3 baar judta hai: 90 − 72 = 18. Item asliyat se zyada theek dikhta hai.

Ilaaj ye hai ki join se **pehle** dono taraf ko har item ki ek row bana do:

1. `received`: `inward` se har `sku` ka total.
2. `dispatched`: `outward` se har `sku` ka total.
3. `position`: `skus` ke saath dono totals aur stock.

Step 2 ke baad har join ko zyada se zyada ek match milta hai, to kuch multiply ho hi nahi sakta.

## Code likho

Dono totals ke liye `LEFT JOIN` lagao aur gayab totals par `COALESCE`. Filter bahar wali query me karo, jahan `stock` ka naam ban chuka hai.

[[code-tabs]]

## Jaancho aur seekho

Sirf receipts wala item, sirf dispatches wala item aur dono ke bina wala item try karo. Teeno list me aa sakne chahiye. Level ke barabar stock low nahi hai. **Time complexity:** `N` movements ke liye dono groupings `O(N log N)` hain, aur joins unique keys par hain, to unka kharch chhota hai. CTEs ke bina yahi totals subqueries me likh sakte the, par naam wale steps ko ek-ek karke check karna aasaan hai.
