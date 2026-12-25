## Samasya

**List price se kam par biki order lines aur har line par bache rupees dhoondho.**

## Samasya samjho

2 prices alag jagah rehte hain: `unit_price` line par, `list_price` product par. Join unhe ek row mein laata hai taaki hum compare kar sakein.

- List price par kuch nahi bachta, isliye test strictly `<` hai.
- NULL `list_price` comparison ko unknown bana deta hai, aur `WHERE` row hata deta hai.
- 2 identical lines 2 sales hain aur dono rehti hain.

## Hal tak pahuncho

Line 2 mein 4 mugs 150 ke hisaab se bikte hain jabki list price 200 hai. Ek mug par 50 bachta hai, to line par 200 bachta hai.

**Kyun ye example?** Ek unit ki bachat aur line ki bachat alag hain, to ye dikhata hai ki `quantity` zaroori hai.

**Pehle join karo, phir dono taraf ke columns compare karo.** Har line ek hi product se match hoti hai, kyunki `product_id`, `products` ki primary key hai, isliye join rows nahi badhata.

> **Note:** Do tables ko compare karne wali condition `WHERE` mein reh sakti hai. Inner join mein ye `ON` jaisi hi rows deti hai, aur `WHERE` padhne mein zyada saaf lagta hai.

## Code likho

Reference ek hi query mein join, filter aur compute karta hai. Doosra tab pehle ek unit ke discount ko naam deta hai.

[[code-tabs]]

## Jaancho aur seekho

Sample 1 par 3 lines qualify karti hain: 1, 2 aur 5. Lines 3 aur 4 test mein fail hoti hain.

> **Note:** Output saaf karne ke liye `DISTINCT` mat lagao. Ye 2 asli sales ko, jo ek jaisi dikhti hain, merge kar sakta hai.

**Time complexity:** `order_items` ka ek scan, primary key lookup ke saath, phir sort: `O(n log n)`.

**Common mistakes:** `quantity` bhool jaana, aur `<>` use karna, jo list price se upar biki lines bhi le aata hai.
