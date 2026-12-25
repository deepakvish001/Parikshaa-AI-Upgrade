## Samasya

**Har sale window ke andar biki aur wapas aayi units ka total nikalo, aur jin sales mein kuch nahi bika unhe bhi rakho.**

## Samasya samjho

Order line par `sale_id` nahi hota. Line 2 cheezon se sale se match hoti hai: same product, aur time window ke andar. Ise **range join** kehte hain.

- `ends_on` ek date hai, par `ordered_at` mein time bhi hai. Text ki tarah `'2026-11-03 18:40:00'` `'2026-11-03'` se bada hai, isliye `BETWEEN` aakhri din kho deta hai.
- NULL `ends_on` ka matlab koi upper limit nahi.
- Ek line ke kai returns ho sakte hain.

## Hal tak pahuncho

Maano 5 units ki ek line ke 2 returns hain, har ek 1 unit ka. `returns` ko seedha join karne par 2 rows banti hain, aur `SUM` 10 units sold ginta hai.

**Kyun ye example?** Yeh sabse chhota case hai jahan doosra join chupchaap total double kar deta hai.

**Pehle `returns` ko har line ki 1 row mein sametto, phir join karo.**

Isliye hum `GROUP BY line_id` se `line_returns` banate hain. Uske baad har join ek line par zyada se zyada 1 row jodta hai. Hum `sales` se `LEFT JOIN` lagate hain, taaki shaant sale bhi 0 aur 0 ke saath rahe.

> **Note:** End ke agle din se compare karo: `ordered_at < date(ends_on, '+1 day')` poora aakhri din le leta hai.

Group `sale_id` se karo, product se nahi: ek product ki kai sales ho sakti hain.

## Code likho

Reference pehle aggregate karta hai. Doosra tab 2 totals ke liye subqueries use karta hai.

[[code-tabs]]

## Jaancho aur seekho

Aakhri din 23:59:59 wali line, agle din 00:00:00 wali line, aur bina lines wali sale check karo.

> **Note:** Range condition `ON` mein rehni chahiye. `WHERE` mein woh shaant sales ko phenk degi.

**Time complexity:** `order_lines(product_id, ordered_at)` par index ho to har sale sirf apni window scan karti hai. Grouping aur sorting `O(n log n)` leti hai.

**Common mistakes:** plain date ke saath `BETWEEN`, raw returns join karna, inner join, aur product se group karna.
