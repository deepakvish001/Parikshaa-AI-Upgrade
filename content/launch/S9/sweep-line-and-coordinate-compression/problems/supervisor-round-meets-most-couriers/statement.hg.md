`d` minute ke ek round ka start aisa chuno ki zyada se zyada couriers ke wait se overlap ho.

- `n` couriers hain. Courier `i` minute `l_i` se minute `r_i` tak wait karta hai.
- Minute `s` par shuru hua round `s` se `s + d` tak chalta hai.
- Supervisor courier se tab **milta** hai jab dono kam se kam 1 minute saath andar hon. Sirf chhoona, jaise round shuru hote hi courier nikle, nahi ginta.

**Aisa poora starting minute `s ≥ 0` chuno jo sabse zyada couriers se mile. Barabari me sabse pehla lo.**

Function `bestRound(couriers, d)` likho (Python aur C me: `best_round`) jo mile couriers ki ginti aur starting minute lautaye.
