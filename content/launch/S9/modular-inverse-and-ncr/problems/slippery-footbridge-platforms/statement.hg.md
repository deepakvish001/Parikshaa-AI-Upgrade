Ek station par platforms `0` se `n` ek line me hain. Ek coolie bhaari trunk lekar unpar chalta hai. Platform `i` (jahan `i < n`) se wo geela footbridge paar karke platform `i + 1` par jaane ki koshish karta hai. Ek koshish **1 minute** leti hai aur `a[i] / b[i]` probability se kaamyaab hoti hai.

Koshish fail ho to wo **ek platform peeche**, `i - 1` par, fisal jaata hai. Platform `0` ke peeche kuch nahi, to wo `0` par hi rehta hai.

**Har sawaal `l r` ke liye batao ki platform `l` se chalkar pehli baar platform `r` par pahunchne me expected kitne minute lagenge.** `l = r` ho to time 0 hai.

Expected value ek fraction `P/Q` hai. `P * Q^(-1)` modulo 1000000007 print karo.

Function `walkTimes(n, a, b, left, right)` likho (Python aur C me: `walk_times`) jo jawab kram se lautaye.
