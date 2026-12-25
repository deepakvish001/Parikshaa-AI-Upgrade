## Samasya

**Har category ke poore subtree ki available dishes gino aur sabse sasti dhoondo.**

## Samasya samjho

Tree ki gehrai fixed nahi hai, isliye self-joins ki koi bhi ginti kaafi nahi hogi. Har category ke liye uske andar aane wali sabhi categories ki list chahiye.

> **Note:** Subtree mein uska apna root hamesha shaamil hota hai. Ye bhoole to parent category par seedhi rakhi dishes gayab ho jayengi.

**Kyun ye example?** `Food` ki apni koi dish nahi, phir bhi do subcategories ki wajah se uska count 3 hai.

## Hal tak pahuncho

`(top_id, category_id)` ke jode banao, matlab "ye category us wali ke andar hai". Anchor har category ko khud ke saath jodta hai. Recursive step ek joda leta hai aur doosre member ki jagah uske har bachche ko rakhta hai, `top_id` wahi rehta hai. Cycle nahi hai, isliye leaves par ye khud ruk jata hai.

Ab har category un sabhi categories se judti hai jo uske andar hain, aur wahan se dishes tak. Group `category_id` par karo, naam par nahi, kyunki naam repeat hote hain.

Availability ki shart `ON` mein jaati hai. Tab poori sold out category ki row bhi 0 count ke saath bachi rehti hai.

## Code likho

[[code-tabs]]

```sql
WITH RECURSIVE under(top_id, category_id) AS (
  SELECT category_id, category_id FROM categories
  UNION ALL
  SELECT u.top_id, c.category_id
  FROM under AS u
  JOIN categories AS c ON c.parent_id = u.category_id
)
SELECT t.category_id,
       t.name,
       COUNT(i.item_id) AS items_count,
       MIN(i.price) AS cheapest_price
FROM categories AS t
JOIN under AS u ON u.top_id = t.category_id
LEFT JOIN items AS i
  ON i.category_id = u.category_id
 AND i.is_available = 1
GROUP BY t.category_id, t.name
ORDER BY items_count DESC, t.category_id;
```

`COUNT(i.item_id)` us NULL row ko nahi ginta jo `LEFT JOIN` khali category ke liye banata hai, aur khali set ka `MIN` NULL hota hai.

## Jaancho aur seekho

Paanch level, parent par rakhi dish, "Rolls" naam ki do categories, sab sold out, aur aisa bachcha jiski id parent se chhoti ho, ye sab try karo.

Time complexity: closure mein har (ancestor, descendant) jode ki ek row hai, `c` categories aur height `h` par zyada se zyada `c * h` rows. `n` dishes jodne par lagbhag O(n * h) rows, phir groups ke liye sort. `parent_id` aur `items.category_id` par index madad karta hai.

Yahi closure subtree ke doosre sawaal bhi hal karta hai, jaise total value ya sabse gehra level; sirf aakhri aggregate badalta hai.
