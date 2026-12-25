Sports day display ke liye students `n` jagahon wale ek gol ghere par khade hain, jagah ke number `0` se `n - 1` hain. Flag bearer jagah `x` se shuru karta hai.

Drill master ke paas `q` commands ki list hai. Commands do tarah ke hain:

- `1 k` (turn): jagah `p` wala student jagah `(p + k) mod n` par jaata hai.
- `2 k` (cross): jagah `p` wala student jagah `(k - p) mod n` par jaata hai.

Yahan `mod n` hamesha `0` se `n - 1` tak ki value deta hai.

Practice ke liye drill master commands ka ek **stretch** `l, l + 1, …, r` chunta hai, flag bearer ko wapas jagah `x` par khada karta hai, aur sirf wahi commands kram se bolta hai. Stretch good hai agar **aakhri command ke baad** flag bearer phir jagah `x` par ho. Beech me kya hota hai, usse farak nahi padta.

**Good stretches gino**, saare pairs `1 ≤ l ≤ r ≤ q` me se.

Function `homeStretches(n, x, type, k)` likho (Python aur C me: `home_stretches`), jahan command `i` `type[i] k[i]` hai.
