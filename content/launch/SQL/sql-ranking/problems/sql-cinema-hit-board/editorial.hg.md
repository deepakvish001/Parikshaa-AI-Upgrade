## Samasya

**Har cinema ke liye places 1 se 3 wale shows list karo, saare ties ke saath.**

## Samasya samjho

Place ek cinema ke andar gini jaati hai, aur aage wale **shows** ginti hai, alag ticket values nahi. Tie se board teen rows se lamba ho sakta hai, ya doosra place hi na bane.

> **Note:** "1 plus mujhse aage wali rows" hi `RANK` ki definition hai.

## Hal tak pahuncho

**Kyun ye example?** Do shows 120 tickets ke saath teesra place share karte hain. Dono aane chahiye, isliye `ROW_NUMBER` nahi chalega.

Ab 200, 200, 150, 140 socho. `RANK` deta hai 1, 1, 3, 4: 140 wala show board se bahar. `DENSE_RANK` deta hai 1, 1, 2, 3 aur use andar le leta hai, jo rule todta hai.

## Code likho

Cancel shows hatao, cinema par partition karke tickets descending me `RANK()` nikalo, phir bahar wali query me `place <= 3` rakho. Doosra tab definition ke hisaab se correlated subquery se aage wale shows ginta hai.

[[code-tabs]]

## Jaancho aur seekho

Pehle sample me Galaxy ka dry run: 210 pehla, 180 doosra, dono 120 wale teesre, aur 95 wala paanchva. Cancel show ranking se pehle hi hat jaata hai.

**Time complexity:** window shows ko cinema aur tickets par sort karta hai, `O(N log N)`. Ginti wala tareeka `(cinema, tickets)` par index ke bina ek bade cinema ke liye `O(N^2)` tak ja sakta hai.

> **Note:** Sirf do shows wale cinema ka bhi board banta hai; teen rows zaroori nahi.

**Common mistakes:** `OFFSET 2` se teesri sabse badi value dhoondhna, jisse teen se kam shows wale cinema gayab ho jaate hain; `DENSE_RANK` use karna; cancel shows ko place dena.
