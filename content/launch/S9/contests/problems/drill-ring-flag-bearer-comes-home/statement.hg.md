Ek gol ghere par `0` se `n - 1` number wali `n` jagahein hain, aur ek flag bearer jagah `x` se shuru karta hai. `q` commands ki list hai, do tarah ki:

- `1 k` (turn): jagah `p` se wo jagah `(p + k) mod n` par jaata hai.
- `2 k` (cross): jagah `p` se wo jagah `(k - p) mod n` par jaata hai.

Yahan `mod n` hamesha `0` se `n - 1` tak ki value deta hai.

**Stretch** matlab commands `l, l + 1, …, r`. Flag bearer ko wapas jagah `x` par rakho aur sirf wahi commands order me chalao. Stretch good hai agar **aakhri command ke baad** wo phir jagah `x` par ho. Beech me kya hota hai, usse farak nahi padta.

**Good stretches gino**, saare pairs `1 ≤ l ≤ r ≤ q` me se.

Function `homeStretches(n, x, type, k)` likho (Python aur C me: `home_stretches`), jahan command `i` `type[i] k[i]` hai.
