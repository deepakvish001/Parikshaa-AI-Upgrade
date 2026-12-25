Hospital ke ek bedside monitor me `20` warning lamps hain. `n` minutes me se har ek me wo kuch lamps ko **flip** karta hai. Minute `i` ek number `f[i]` hai: bit `b` tab `1` hota hai jab us minute me lamp `b` flip hota hai.

Lagataar minutes ka ek **period** lo, minute `l` se minute `r` tak. Saare lamps band se shuru karo aur sirf us period ke flips lagao. Lamps ko ek binary number `v` ki tarah padho, jo `f[l], ..., f[r]` ka XOR hai. Period ka **strain** `v` guna `v` hai.

**Saare periods ke strain ka sum nikaalo**, modulo `1000000007`.

Function `totalStrain(n, f)` likho (Python aur C me: `total_strain`) jo ye lautaye.
