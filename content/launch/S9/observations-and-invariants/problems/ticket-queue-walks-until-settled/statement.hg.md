Ek line me `n` windows hain, number `1` se `n`. Window `i` ki queue me `a[i]` log khade hain.

Jab bhi kisi window `i` ki queue window `i + 1` se **strictly lambi** ho, queue `i` ka ek aadmi chalkar queue `i + 1` me ja sakta hai. Ek baar me ek hi aadmi chalta hai, aur aisi koi bhi window agli ho sakti hai. Left taraf koi kabhi nahi jaata. Ye tab tak chalta hai jab tak koi walk possible na rahe.

**Total walks ki ginti batao.** Chalna hamesha rukta hai, aur chahe koi bhi window pehle chale, total same rehta hai.

Function `countWalks(a)` likho (Python aur C me: `count_walks`) jo ye number lautaye.
