Ek mele me `n` food stalls ek line me hain. Stall `i` ka code `a_i` hai. `a_i` ko divide karne wala har prime number us stall ka ek ingredient hai. Code `1` wale stall me koi ingredient nahi.

Ek visitor ek diet number `x` lekar aati hai: `x` ko divide karne wale primes wo ingredients hain jinse use savdhaan rehna hai. Wo stall tabhi accept karti hai jab **theek ek** prime number `a_i` aur `x` dono ko divide kare. Wo prime kitni baar divide karta hai, isse farak nahi padta.

`q` visitors aate hain. **Har visitor `(l, r, x)` ke liye gino ki stalls `l, l+1, ..., r` me se wo kitne accept karti hai.**

Function `countOne(n, a, q, l, r, x)` likho (Python aur C me: `count_one`) jo `q` ginti order me lautaye.
