## Samasya

**Scoreboard banao: har house ki entries aur total points, sabse achha pehle.**

## Samasya samjho

"Har house ke liye" matlab `GROUP BY house`. Grouping ke baad `COUNT` aur `SUM` har house ke andar alag-alag chalte hain.

> **Note:** `SUM` NULL values ko chhod deta hai, lekin group me aur kuch na ho to sum NULL hota hai, 0 nahi.

## Hal tak pahuncho

Socho Ganga ki do entries abhi tay nahi hui, aur Yamuna ko -5 ki penalty mili.

**Kyun ye example?** Ye bina numbers wale group aur zero se neeche wale total, dono ko test karta hai.

Ganga ki 2 entries hain, to hum `COUNT(*)` se rows ginte hain, `COUNT(points)` se values nahi. Uska total 0 dikhna chahiye, to sum ko `COALESCE` me lapeto. Phir 0, -5 se upar aata hai, jaisa hona chahiye.

`WHERE points > 0` se filter karna saaf dikhta hai lekin galat hai: ye wo entries phenk deta hai jinhe ginna zaroori hai.

## Code likho

`house` se group karo, dono aggregates select karo, aur total se order karo, zyada se kam. `ORDER BY` me `total_points` naam use kar sakte ho. `house` ko doosri sort key banane se ties suljh jaate hain.

[[code-tabs]]

## Jaancho aur seekho

Sample par Ganga 9 ke saath aage hai. Yamuna aur Kaveri 5 par barabar hain, aur Kaveri pehle aata hai kyunki K, Y se pehle hai. Khali table me koi group nahi, to koi row nahi.

**Time complexity:** ek scan, phir groups banane ke liye sorting, `O(n log n)`; thode se houses ka aakhri sort bahut chhota hai.

**Aam galtiyan:** NULL total; entries ke liye `COUNT(points)`; tie-break na dena; jin rows ko ginna hai unhe filter kar dena.
