Ek loop line par gol me `m` stations hain, number `0` se `m - 1`. Ek special train stop number `0` par station `s` par hai. Ek stop se agle stop tak wo theek `a` station aage jaati hai, to stop number `t` par wo station `(s + a * t) mod m` par hoti hai. Train kabhi rukti nahi, chalti rehti hai.

Ek photographer station `x` par khada hai. Wo sirf `L` se `R` number wale stops dekh sakta hai.

**Har sawaal ke liye gino ki `L ≤ t ≤ R` wale kitne stop numbers `t` par train station `x` par hoti hai.** Har sawaal ka apna loop hai. `m` ka prime hona zaroori nahi.

Function `visits(m, a, s, x, lo, hi)` likho jo ek sawaal ka jawab, yaani ginti, lautaye.
