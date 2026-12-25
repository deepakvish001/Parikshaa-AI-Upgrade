Booking hall me `n` ticket counters aur `n` clerks hain. Clerk `k` counter `k` ka hai. Festival ki bheed ke baad sab gadbad ho gaye: counter `i` par clerk `p[i]` baitha hai, aur har clerk theek ek counter par hai.

Do tarah ke badlav allowed hain:

- **rotation:** koi bhi teen alag counters chuno; unke clerks gol ghoomte hain, taaki teeno ko in teen me se naya counter mile;
- **swap:** do clerks counter badal lete hain. Ye sirf station master order kar sakta hai.

Har clerk ko apne counter par pahunchna hai.

**Pehle swaps jitne kam ho sakein utne karo. Utne swaps wale sab tareekon me se rotations sabse kam rakho.** Dono ginti batao.

Function `restoreCounters(p)` likho (Python aur C me: `restore_counters`) jo swaps aur rotations ki ginti lautaye.
