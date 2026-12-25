## Samasya

Ek report date ke liye har subscriber ka plan nikalo, aise log se jisme rows sirf judti hain.

## Samasya samjho

Jawab 3 baaton se tay hota hai. Future ki rows abhi ginti mein nahi. Baaki mein sabse nayi `effective_date` jeetti hai, aur barabar date par bada `record_id`. Aakhir mein, agar jeetne wali row `'cancel'` hai to us insaan ka koi plan nahi.

**Kyun ye example?** Asha theek report date par plan badalti hai, Bilal cancel karke wapas aata hai, aur Charu aur Dev ki kuch rows abhi future mein hain.

> **Note:** Data entry ka order time ka order nahi hai. Back-dated row ka `record_id` bada hota hai par date purani.

## Hal tak pahuncho

"Har subscriber ki latest row" wahi classic top-1-per-group sawaal hai:

1. `plan_records` ko `report` se join karo aur report date tak ki dates rakho. Khaali `report` apne aap 0 rows dega.
2. Har subscriber ki rows ko `ROW_NUMBER()` se number do, nayi pehle, dono sort keys ke saath.
3. Number 1 rakho.
4. Ab jaakar `action = 'set'` maango.

Step 4 pehle kiya to cancel row gayab ho jaati hai aur usse pehle wala plan latest dikhne lagta hai.

## Code likho

Pehla tab window function se rank karta hai. Doosra har subscriber ke liye wahi ek lagu `record_id` maangta hai.

[[code-tabs]]

## Jaancho aur seekho

Test karo: report date wali row, ek date par 2 rows dono entry order mein, plan ke baad cancel, cancel ke baad plan, aur bina row wala subscriber.

**Time complexity:** `N` records ko rank karne mein sort `O(N log N)` hai; subscribers ka join primary key se hota hai.

> **Note:** `MAX(effective_date)` ko table se wapas join karo to us date ki har row aati hai, yaani wo tie-break nahi hai.
