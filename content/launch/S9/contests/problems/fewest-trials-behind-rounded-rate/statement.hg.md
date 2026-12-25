Kushti coach ki report batati hai ki trainee ka daav kitni baar safal hota hai, `k` decimal places tak round karke. Usme poora number `p` likha hai, jiska matlab rate `p / 10^k` hai.

Asli ginti thi: `n` throws me se `m` safal. Report aadhe ko upar round karti hai. To wo `p` theek tab dikhati hai jab `(2p - 1) / (2 · 10^k) ≤ m / n < (2p + 1) / (2 · 10^k)` ho.

**Kam se kam kitne throws `n ≥ 1` se ye report ban sakti hai, aur uske saath wala `m` batao.**

Function `fewestTrials(k, p)` likho (Python aur C me: `fewest_trials`) jo `n` aur `m` lautaye.
