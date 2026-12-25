Station ka platform `R` rows aur `C` columns ke square tiles ka floor hai. Second `0` par `k` workers us par khade hain. Ek tile par kai workers ho sakte hain.

Har second **har** worker ko ek step lena hi padta hai, aur platform par hi rehna hai:

- porter (type `P`) us tile par jaata hai jiski ek side uske tile se judi ho;
- sweeper (type `S`) us tile par jaata hai jo uske tile ko sirf kone par chhuti ho.

Do workers ki jodi **mil sakti hai** agar tum dono ke steps aise chun sako ki kisi second `t ≥ 0` par dono ek hi tile par hon.

**Kitni jodiyan mil sakti hain, ginke batao.** Har jodi ko alag se jaancho.

Function `meetingPairs(kind, r, c)` likho (Python aur C me: `meeting_pairs`). Worker `i` ka type `kind[i]` hai aur wo row `r[i]`, column `c[i]` se shuru karta hai.
