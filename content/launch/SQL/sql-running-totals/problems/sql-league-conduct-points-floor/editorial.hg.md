## Samasya

Har entry ke baad conduct points dikhao. Wo har season naye hote hain aur kabhi negative nahi.

## Samasya samjho

Ye floor wala running total hai. Floor jab girna rokta hai, to kata hua hissa wapas nahi aata.

> **Note:** `MAX(0, running_sum)` kaafi nahi hai. Andar ka sum negative hi rehta hai aur chupchaap baad ke offences ko kaat deta hai.

## Hal tak pahuncho

**Kyun ye example?** Changes 3, -5, 2 lo. Sahi points 3, 0, 2 hain. Seedha running total 3, -2, 0 hota hai.

Doosri entry par seedha total -2 hai. Floor ne theek itna hi phenka tha. To use wapas jodo: teesri entry par 0 - (-2) = 2.

Aam taur par ab tak phenka gaya hissa seedhe total ki sabse neechi value hai, agar wo 0 se neeche ho. To:

`points = total - MIN(0, lowest total so far)`

Ab tak ka sabse neecha total ek running `MIN` hai, yaani pehli window ke upar doosri window. Window ke andar window nahi likh sakte, isliye total ko CTE me nikalo.

Doosra tareeka hai recursive CTE se har baar 1 row lekar chalna aur har step ke baad clamp karna.

## Code likho

Dono windows me `PARTITION BY player, season`, order `match_day, entry_id` aur `ROWS` frame hai.

[[code-tabs]]

`MIN(0, ...)` me 2 arguments hain, to ye do me se chhoti value wala ordinary function ban jata hai.

## Jaancho aur seekho

Negative pehli entry, pending report aur 1 din me 2 entries try karo.

**Time complexity:** sorting `O(N log N)` leti hai; har window 1 pass hai. Recursive walk N steps leta hai aur use agli row jaldi dhoondhne ka tareeka chahiye.

**Takeaway:** floor ka matlab hai running total me se 0 ke neeche ka sabse gehra gota ghatana.
