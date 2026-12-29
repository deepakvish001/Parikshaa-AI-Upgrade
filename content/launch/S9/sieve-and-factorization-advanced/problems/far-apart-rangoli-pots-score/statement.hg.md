`n` colour pots ek line me hain, position `1` se `n` tak. Pot `i` me `a_i` gram colour hai.

Tum **do alag pots** chunte ho, positions `i < j` par. Maan lo `g = gcd(a_i, a_j)`: wo sabse bada cup size jisse dono pots poore khaali ho jaayein. Pair ko `g · (j − i)` points milte hain.

**Kisi pair ko zyada se zyada kitne points mil sakte hain, ye batao.**

Function `bestScore(n, a)` likho (Python aur C me: `best_score`) jo ye number lautaye.
