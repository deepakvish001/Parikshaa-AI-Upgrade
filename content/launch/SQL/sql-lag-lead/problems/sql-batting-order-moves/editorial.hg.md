## Samasya

Sirf wo matches dikhao jahan player ki batting position pichhle match se alag hai. Sample 1 me Asha 3, 3, 5 khelti hai, to sirf 5 wala move list hota hai.

## Samasya samjho

Har row ek padosi se compare hoti hai, phir zyadatar rows hata di jaati hain. NULL do tarah ka hai: "bat nahi kiya", aur "pehle koi match hi nahi". Inhe mix mat karo.

> **Note:** `4 <> NULL` unknown hai, to row hat jaati hai. `4 IS NOT NULL` true hai. SQLite me `a IS NOT b` values compare karta hai aur do NULL ko barabar maanta hai.

## Hal tak pahuncho

**Kyun ye example?** Socho 7, did-not-bat, did-not-bat, 7. Beech ka joda chup rehna chahiye, jabki dono sire asli changes hain.

1. Har `player` ke andar, `match_date, match_id` ke order me, `LAG(batting_pos)` ko `old_pos` lo.
2. `LAG(match_id)` bhi lo. Ye sirf tab NULL hota hai jab pehle koi match nahi, kyunki `match_id` kabhi NULL nahi.
3. CTE ke bahar wo rows rakho jahan `prev_match IS NOT NULL AND old_pos IS NOT new_pos`.

Filter window ke saath nahi lag sakta, kyunki `WHERE` pehle chalta hai aur padosi hi badal deta.

## Code likho

Tabs me window wala version hai aur ek jo subquery se pichhla match dhoondhkar usse join karta hai.

[[code-tabs]]

Doosre version me inner join pehle match ko khud hata deta hai.

## Jaancho aur seekho

Ek date ke do match, dates ke ulte match numbers, aur kabhi bat na karne wala player check karo.

**Time complexity:** player aur date se ek sort, `O(N log N)`, phir ek pass. Subquery wala version har row par scan kar sakta hai, sahi index na ho to `O(N^2)`.

**Takeaway:** compare karne se pehle poochho ki NULL ka matlab kya hai.
