Ek warehouse robot floor ke point `(0, 0)` se shuru karta hai. Uske paas `n` moves ki list hai. Move `i` ki lambai `d_i` hai, aur har move ke liye operator **chaar me se ek direction** chunta hai:

- north: `y`, `d_i` se badhta hai;
- south: `y`, `d_i` se ghatta hai;
- east: `x`, `d_i` se badhta hai;
- west: `x`, `d_i` se ghatta hai.

Robot saare `n` moves diye gaye order me karta hai. Un `n` directions ki list ek **plan** hai.

**Wo plans gino jinke baad robot theek `(X, Y)` wali shelf par khada ho.** Do plans alag hain agar kisi move ko alag direction mili ho.

Function `countPlans(n, X, Y, d)` likho (Python aur C me: `count_plans`) jo ye ginti lautaye.
