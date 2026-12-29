Platforms `0` se `n` ek line me hain. Platform `i` (jahan `i < n`) se tum platform `i + 1` par jaane ki koshish karte ho. Ek koshish **1 minute** leti hai aur `a[i] / b[i]` probability se success hoti hai.

Koshish fail ho to tum **ek platform peeche**, `i - 1` par, fisal jaate ho. Platform `0` ke peeche kuch nahi, to `0` par hi rehte ho.

**Har sawaal `l r` ke liye batao ki platform `l` se chalkar pehli baar platform `r` par pahunchne me expected kitne minute lagenge.** `l = r` ho to time 0 hai.

Expected value ek fraction `P/Q` hai. `P * Q^(-1)` modulo 1000000007 print karo.

Function `walkTimes(n, a, b, left, right)` likho (Python aur C me: `walk_times`) jo jawab order me lautaye.
