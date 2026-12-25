## Samasya

**Har build order ko base parts tak kholo aur jodo ki har part kitna chahiye.**

## Samasya samjho

Quantity ek raaste par **guna** hoti hai aur alag raaston ke beech **judti** hai. Teen desk, har desk mein do drawer aur har drawer mein chhe screw, yaani 36 screw; frame ke screw alag se.

> **Note:** Do alag raaston ke numbers bilkul same ho sakte hain. Phir bhi woh do alag demand hain.

**Kyun ye example?** Screw desk tak frame aur drawer dono se pahunchte hain.

## Hal tak pahuncho

Recursive CTE orders se hi shuru karo: `(part_id, units)`. Har step `bom` mein part ke bachche dhoondta hai aur quantity ko guna karta hai. Chalte waqt kuch nahi jodte; har raasta apni row rakhta hai.

`UNION ALL` lagao. Sirf `UNION` ek jaisi rows hata deta hai, to 4 bolt maangne wali baayi aur daayi taang se sirf 4 bachenge.

Anchor orders hain, isliye screw ka seedha order pehle se ek row hai. Koi part khud ko nahi rakhta, to walk khatam hoti hai.

Aakhir mein sirf bina bachchon wale parts rakho, `part_id` par group karo (naam par nahi), sum lo aur 0 total hatao.

## Code likho

[[code-tabs]]

```sql
WITH RECURSIVE need(part_id, qty) AS (
  SELECT part_id, units FROM build_orders
  UNION ALL
  SELECT b.child_id, n.qty * b.qty
  FROM need AS n
  JOIN bom AS b ON b.parent_id = n.part_id
)
SELECT p.part_id, p.name, SUM(n.qty) AS total_qty
FROM need AS n
JOIN parts AS p ON p.part_id = n.part_id
WHERE NOT EXISTS (SELECT 1 FROM bom AS b WHERE b.parent_id = n.part_id)
GROUP BY p.part_id, p.name
HAVING SUM(n.qty) > 0
ORDER BY total_qty DESC, p.part_id;
```

## Jaancho aur seekho

Do barabar raaste, do ek jaise order, spare part ka order, 0 unit ka order aur paanch level gehri kit test karo.

Time complexity: walk har part ki nahi, order hue part se har raaste ki ek row banata hai. Bahut shared sub-assemblies mein ye tezi se badh sakta hai; pehle duplicate orders jod dene se kam hota hai. Har step `bom` par `parent_id` (primary key) ka index lookup hai, phir `GROUP BY` aur `ORDER BY` ke liye sort, `r` walk rows par O(r log r).

Recursive query apne recursive step ke andar `SUM` nahi laga sakti, aakhir mein jodne ki ye ek aur wajah hai.
