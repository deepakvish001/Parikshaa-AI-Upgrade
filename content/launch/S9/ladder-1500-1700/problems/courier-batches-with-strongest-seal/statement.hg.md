Ek blood camp me `n` sample tubes ek line me hain. Tube `i` par code `a[i]` hai. Tubes lab tak **theek `k` courier batches** me jaati hain. Har batch lagataar tubes ka hissa hai, koi batch khali nahi, batches line ke order me hain, aur har tube ek batch me hai.

Batch ka **check code** uski tubes ke codes ka XOR hai. Poore dispatch ki **seal** `k` check codes ka bitwise AND hai.

**Line ko aise kaato ki seal jitni ho sake utni badi ho, aur wo sabse badi seal lautao.**

Function `bestSeal(n, k, a)` likho (Python aur C me: `best_seal`).
