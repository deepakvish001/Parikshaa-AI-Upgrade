Ek run me order se `n` laps hain. Lap `i` `d[i]` metres lambi hai aur `t[i]` seconds leti hai.

**Stretch** yaani lagataar ek ya zyada laps. Uski **pace** hai total time divided by total lambai, seconds per metre me; chhoti pace behtar hai. Saare `n (n + 1) / 2` stretches ko sabse chhoti pace se sabse badi tak likho. Barabar pace wale saare stretches list me rehte hain.

**Is list ke `k`-th stretch ki pace nikaalo.** `10^-6` tak ka absolute ya relative error maanya hai.

Function `kthPace(n, k, d, t)` likho (Python aur C me: `kth_pace`) jo wo pace lautaye.
