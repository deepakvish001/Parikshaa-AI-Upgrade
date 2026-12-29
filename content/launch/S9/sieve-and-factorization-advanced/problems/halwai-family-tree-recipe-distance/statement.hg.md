Recipes ke number `1, 2, 3, ...` hain. Har recipe `x > 1` ek purani recipe se bani hai: recipe `x / p` se, jahan `p` **wo sabse chhota prime number hai jo `x` ko divide karta hai**. To saari recipes ek tree banati hain jiski root recipe `1` hai.

Jaise recipe `12`, `6` se aati hai, `6`, `3` se, aur `3`, `1` se.

Ek **step** matlab kisi recipe se us recipe par jaana jisse wo bani hai, ya ulta. **`q` pairs `(a, b)` me se har ek ke liye batao ki recipe `a` se recipe `b` tak kam se kam kitne steps lagte hain.**

Function `treeDistance(q, a, b)` likho (Python aur C me: `tree_distance`) jo `q` jawab usi order me lautaye.
