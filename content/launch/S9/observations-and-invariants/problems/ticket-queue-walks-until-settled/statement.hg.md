Station par `n` ticket windows ek line me hain, number `1` se `n`. Window `i` ki queue me `a[i]` log khade hain.

Log besabar hain. Jab bhi kisi window `i` ki queue window `i + 1` se **strictly lambi** ho, queue `i` ka ek aadmi chalkar queue `i + 1` me ja sakta hai. Ek baar me ek hi aadmi chalta hai, aur aisi koi bhi window agli ho sakti hai. Baayin taraf koi kabhi nahi jaata. Ye tab tak chalta hai jab tak koi walk possible na rahe.

**Kul walks ki ginti batao.** Ye dikhaya ja sakta hai ki chalna hamesha rukta hai, aur chahe koi bhi window pehle chale, total same rehta hai.

Function `countWalks(a)` likho (Python aur C me: `count_walks`) jo ye number lautaye.
