## Samasya

**Har film ke liye Saturday aur Sunday ke tickets jodo, aur baaki sab dino ke tickets alag jodo.** Zyada weekend tickets wali film pehle aati hai.

## Samasya samjho

Table me sirf date hai, to hafte ka din usi se nikalna padega.

- Weekend matlab Saturday aur Sunday. Yahan Friday weekday hai.
- NULL ginti kuch nahi jodti, par film phir bhi dikhni chahiye.
- Jis side par koi show nahi, wahan 0 aata hai, NULL nahi.

> **Note:** `strftime` hamesha **text** return karta hai. `strftime('%w', d) IN (0, 6)` text ko numbers se compare karta hai, kuch match nahi hota aur koi error bhi nahi aata.

**Kyun ye example?** Sirf weekday shows wali film, dono side wali film ke saath, turant bata deti hai ki tumhari query zero sambhalti hai ya nahi.

## Hal tak pahuncho

Pehla idea hai do queries, ek me weekend wala `WHERE` aur doosri me weekday wala, phir film par join. Ye sirf un films ke liye chalta hai jo dono halves me hain. Jo film kabhi weekend par nahi chali, wo inner join se gayab ho jaati hai.

Zyada safe idea hai har row ko ek baar padho aur sum ke andar hi tay karo ki wo kis side ki hai. `strftime('%w', show_date)` Sunday ke liye `'0'` se Saturday ke liye `'6'` tak deta hai. Phir `CASE` tickets ko ek column me jodta hai aur doosre me 0. `COALESCE` gayab ginti ko sum tak pahunchne se pehle 0 bana deta hai.

Doosra tareeka `julianday` ka hai: 1.5 jodo, integer banao aur 7 se remainder lo. Remainder phir Sunday par 0 aur Saturday par 6 aata hai.

## Code likho

`film` par group karo, do sum banao, phir weekend column aur film ke naam se sort karo.

[[code-tabs]]

## Jaancho aur seekho

Aisi film jaancho jiske saare counts NULL hon (do zero), barabar weekend total wali do films (naam tay karega), aur 31 December se 1 January.

**Time complexity:** `N` shows ka ek scan, phir grouping aur final order ke liye sort, `O(N log N)`. Extra space har film ka ek group.

**Takeaway:** conditional sum wala ek pass har group ko bachata hai, to kuch khota nahi.
