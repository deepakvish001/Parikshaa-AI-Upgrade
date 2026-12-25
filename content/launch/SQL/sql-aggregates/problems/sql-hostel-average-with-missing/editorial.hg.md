## Samasya

**Rooms gino, bina padhe meter gino, aur jin rooms ki reading hui unke units ka average nikalo.**

## Samasya samjho

Yahan "kuch nahi" do tarah ka hai. 0 ek reading hai: room ne bijli use nahi ki. NULL ka matlab hai ki kisi ko pata nahi room ne kitni use ki.

> **Note:** NULL zero nahi hota. Column par lagne wala har aggregate, jaise `AVG(units)`, NULL values ko bas chhod deta hai.

## Hal tak pahuncho

Teen rooms lo jinke units 60, 0 aur NULL hain.

**Kyun ye example?** Isme ek normal value, ek sachcha zero aur ek gayab value hai, isliye har galat idea pakda jaata hai.

Reading do rooms ki hui, to average (60 + 0) / 2 = 30 hai. NULL ko 0 banaoge to 3 se divide karke 20 aayega. `units > 0` se filter karoge to 60 aayega. Sahi sirf 30 hai.

Ginti ke liye, `COUNT(*)` rows ginta hai, jabki `COUNT(units)` wo rows ginta hai jinme value hai. Dono ka farak bina padhe meters ki ginti hai.

## Code likho

`WHERE` ki zarurat nahi, kyunki aggregates NULL ko khud sambhal lete hain. Doosra tab average haath se nikalta hai: `* 1.0` par dhyan do, iske bina SQLite do integers ko divide karke decimals gira deta hai.

[[code-tabs]]

## Jaancho aur seekho

Sample par `COUNT(*)` aur `COUNT(units)` dono 4 hain, to `not_read` 0 hai, aur average 45.0 hai. Khali table par bhi query ek row deti hai: 0, 0 aur NULL.

**Time complexity:** table ka ek scan, `O(n)`, aur extra space constant. Koi sorting nahi hoti.

**Aam galtiyan:** `units` ko `COALESCE(units, 0)` me lapetna; integer division; `WHERE` se zeros hata dena.
