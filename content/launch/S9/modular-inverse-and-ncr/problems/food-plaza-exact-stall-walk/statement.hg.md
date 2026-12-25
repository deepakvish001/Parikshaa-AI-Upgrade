Station hall ka farsh tiles ka grid hai. Coolie tile `(0, 0)` par khada hai aur use tile `(A, B)` tak jaana hai. Ek step me wo `(x, y)` se `(x+1, y)` ya `(x, y+1)` par jaata hai, to har walk ki length sabse chhoti hoti hai.

Food plaza un saare tiles par hai jahan `x1 ≤ x ≤ x2` aur `y1 ≤ y ≤ y2`. Uske har tile par ek stall hai. Plaza shuru wale column ya row ko, aur aakhri column ya row ko nahi chhoota.

Coolie **theek `t` stalls** se guzarna chahta hai, yaani har plaza tile gino jis par wo pair rakhta hai. `t = 0` ka matlab hai ki wo plaza se door rehta hai.

**Aisi walks gino.** Do walks alag hain agar wo alag tiles par jaati hain. Ginti modulo `1000000007` print karo.

Function `countWalks(A, B, x1, y1, x2, y2, t)` likho (Python aur C me: `count_walks`).
