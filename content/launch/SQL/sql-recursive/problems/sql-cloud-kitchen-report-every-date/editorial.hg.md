## Samasya

**Report window ki har date ke liye ek row lautao, jisme delivered orders ki ginti aur unka revenue ho.**

## Samasya samjho

`orders` par `GROUP BY` sirf wahi dates de sakta hai jo `orders` mein maujood hain. Jis din kuch nahi bika uski koi row nahi, to woh chupchaap gayab ho jata hai. Pehle calendar banana padega, phir us par orders jodne honge.

> **Note:** Jab report mein "zero" wale din dikhane hon, to dinon ki list facts table se nahi aa sakti.

**Kyun ye example?** Pehle sample mein 1 March par ek bhi order nahi hai, aur window February se March mein jati hai. Dono sahi aane chahiye.

## Hal tak pahuncho

Recursive CTE ke do hisse hote hain. Anchor pehli row deta hai, yaani `start_date`. Recursive step pichhli row mein `date(day, '+1 day')` se ek din jodta hai. `day < last_day` wali shart use rokti hai, isliye `end_date` ek baar banta hai aur uske aage kuch nahi. SQLite ka date function mahine ki lambai aur leap year jaanta hai.

Phir doosre CTE mein har date ke delivered orders ka total nikalo, aur calendar ko usse `LEFT JOIN` karo. Jin dinon ka match nahi, unhe NULL milta hai, jise `COALESCE` 0 bana deta hai.

## Code likho

[[code-tabs]]

```sql
WITH RECURSIVE days(day, last_day) AS (
  SELECT start_date, end_date FROM report_window
  UNION ALL
  SELECT date(day, '+1 day'), last_day FROM days WHERE day < last_day
),
daily AS (
  SELECT date(placed_at) AS day, COUNT(*) AS delivered_orders, SUM(amount) AS revenue
  FROM orders
  WHERE status = 'delivered'
  GROUP BY date(placed_at)
)
SELECT d.day,
       COALESCE(x.delivered_orders, 0) AS delivered_orders,
       COALESCE(x.revenue, 0) AS revenue
FROM days AS d
LEFT JOIN daily AS x ON x.day = d.day
ORDER BY d.day;
```

Status wala filter `daily` ke andar hai. Agar use `LEFT JOIN` ke baad `WHERE` mein rakhoge, to jis din sirf cancelled order the woh din hi ud jayega. `COUNT(*)` orders ginta hai, khoye bill wale bhi.

## Jaancho aur seekho

Khali window, bina order wali window, leap day, saal ka badalna aur `00:00` wala order check karo. Do midnight ke beech text par `BETWEEN` lagaoge to aakhri wala order do baar gina jayega.

Time complexity, `d` din aur `n` orders ho to: orders ka ek scan aur sort, O(n log n), aur join ke liye O(d log n). `placed_at` ka index `date(placed_at)` mein kaam nahi aata, par range condition use kar sakti hai.

Yahi calendar wala idea ghante, hafte ya mahine par bhi chalta hai: sirf step aur rukne ki shart badalti hai.
