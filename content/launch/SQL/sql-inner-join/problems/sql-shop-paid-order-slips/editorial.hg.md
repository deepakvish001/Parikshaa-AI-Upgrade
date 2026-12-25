## Samasya

**Registered customers ke paid orders ko customer ke naam aur city ke saath list karo, sabse bada pehle.**

## Samasya samjho

Order mein sirf `customer_id` hota hai. Naam aur city `customers` mein rehte hain, isliye humein dono tables chahiye.

- Guest order ka `customer_id` NULL hai. NULL kisi ke barabar nahi hota, to woh kisi customer se match nahi karta.
- Sirf `'paid'` orders gine jaate hain.
- Do orders ka amount same ho sakta hai, isliye tie-break `order_id DESC` order pakka karta hai.

## Hal tak pahuncho

Customer 1 ka order 102 lo. Hum `customers` mein woh row dhoondhte hain jiska `customer_id` 1 hai, aur dono rows ko jod dete hain. Yahi inner join hai.

**Kyun ye example?** Sample 1 mein ek guest order aur ek cancelled order bhi hai, yaani woh do rows jinhe gayab hona chahiye.

**Inner join sirf match karne wale pairs rakhta hai**, isliye guest order bina kisi extra test ke hat jaata hai.

> **Note:** Un columns par join karo jinka matlab same ho. `order_id` aur `customer_id` dono integers hain, to SQL unhe khushi se match kar dega aur bina error ke galat naam de dega.

## Code likho

`customer_id` par join karo, `status` par filter lagao, phir sort karo. Doosre tab mein wahi join comma aur `WHERE` se likha hai.

[[code-tabs]]

## Jaancho aur seekho

Sample 1 mein join order 103 ko hatata hai, filter order 104 ko hatata hai, aur sort 105 ko 102 se pehle rakhta hai kyunki dono ka amount 900 hai.

> **Note:** Rows jis order mein store hain us par kabhi bharosa mat karo. Poora sort likho.

**Time complexity:** `orders` ka ek scan, har order ke liye primary key lookup, phir sort: `O(n log n)`.

**Common mistakes:** `LEFT JOIN`, jo guest orders ko NULL naam ke saath wapas le aata hai, aur sirf `amount` par sort.
