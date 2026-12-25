Ek ambulance control room me `n` ambulances hain. Har ek ka alag **badge number** `0` se `2^30 − 1` tak hai. Badge numbers tum dekh nahi sakte.

Har subah ek **day key** `y` hoti hai. Ambulance ki **priority** `badge XOR y` hai. Ambulances ko priority ke badhte order me call kiya jaata hai, to pehli call sabse chhoti priority ko jaati hai.

Tum register se `ask(lo, hi)` se sawaal pooch sakte ho. Wo batata hai ki `lo` se `hi` tak, dono included, kitne badge numbers hain. **`ask` ko zyada se zyada 30 baar call kar sakte ho.**

**Us ambulance ka badge number dhoondo jise k-th call jaati hai.**

Function `findBadge(n, y, k)` likho (Python aur C me: `find_badge`) jo wo badge number lautaye. Function `ask` pehle se diya hua hai. Agar use 30 se zyada baar call karoge, to program `Too many questions` print karta hai aur test fail hota hai.
