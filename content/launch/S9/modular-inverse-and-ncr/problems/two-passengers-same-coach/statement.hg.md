Ek train me `n` coaches ek line me hain, aur coach `i` me `c[i]` passengers hain. Railway coaches `l` se `r` tak ke block par lucky draw karta hai: us block se **do alag passengers** chune jaate hain, aur har aisi jodi ke chune jaane ka chance barabar hai.

**Har draw ke liye probability batao ki dono winners ek hi coach me baithe hon.**

Probability ek fraction `P/Q` hai. `P * Q^(-1)` modulo 1000000007 print karo, jahan `Q^(-1)` wo number hai jisse `Q * Q^(-1) = 1` modulo 1000000007 hota hai. Agar block me 2 se kam passengers hain, to draw ho hi nahi sakta: jawab `-1` hai.

Function `sameCoach(n, c, left, right)` likho (Python aur C me: `same_coach`) jo har draw ka jawab kram se lautaye.
