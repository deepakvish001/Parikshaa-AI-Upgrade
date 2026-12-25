## Samasya

Har station aur har logged din ke liye us din ki baarish, pichhle 7 calendar dino ki baarish aur unme se kitne dino ki reading hai, ye nikalo.

## Samasya samjho

Table me har reading ki ek row hai, har din ki nahi. Kisi din 2 readings ho sakti hain aur kisi din ek bhi nahi.

> **Note:** Jis din kuch nahi aaya uski row hi nahi hai, isliye "6 rows peeche" aur "6 din peeche" alag jagah hain. Sawaal dino ke baare me hai.

## Hal tak pahuncho

**Kyun ye example?** Mahine ke logged din 1, 2, 7 aur 8 lo. Din 8 par period din 2 se 8 tak hai. Rows ginoge to din 1 bhi aa jayega, jo bahut purana hai.

Isliye kaam 2 step me karo. Pehle `GROUP BY station, log_day` karo aur NULL total ko 0 banao. Ab har din ki theek 1 row hai, to window me `COUNT(*)` din ginta hai.

Doosra, window ko dino me naapa hua frame do. Number wala `RANGE` frame `ORDER BY` column ki values ko compare karta hai. `julianday(log_day)` date ko din ka number bana deta hai, to `6 PRECEDING` ka matlab hai "6 kam wale din number se is din tak". Kul 7 din hote hain.

Dates par self-join se bhi ho sakta hai.

## Code likho

Pehla tab 1 named window use karta hai; doosra self-join hai.

[[code-tabs]]

`PARTITION BY station` ek station ko doosre ki baarish lene se rokta hai.

## Jaancho aur seekho

Year end, 29 February aur theek 7 din ka gap try karo.

**Time complexity:** grouping aur ordering `O(N log N)` lete hain; uske baad window 1 pass karti hai. Self-join har din ke liye 7 tak din milata hai.

**Takeaway:** rows ginni hon to `ROWS`, doori naapni ho to `RANGE`.
