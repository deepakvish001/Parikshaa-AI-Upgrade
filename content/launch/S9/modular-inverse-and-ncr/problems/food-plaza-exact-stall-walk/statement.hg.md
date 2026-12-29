Ek grid par tum tile `(0, 0)` se shuru karke tile `(A, B)` tak jaate ho. Ek step me `(x, y)` se `(x+1, y)` ya `(x, y+1)` par jaate ho.

Food plaza un saare tiles par hai jahan `x1 ≤ x ≤ x2` aur `y1 ≤ y ≤ y2`, har tile par ek stall. Plaza shuru wale column ya row ko, aur aakhri column ya row ko nahi chhoota.

Walk ko **theek `t` stalls** se guzarna hai, yaani har plaza tile gino jis par pair padta hai. `t = 0` ka matlab hai ki wo plaza se door rehti hai.

**Aisi walks gino.** Do walks alag hain agar wo alag tiles par jaati hain. Ginti modulo `1000000007` print karo.

Function `countWalks(A, B, x1, y1, x2, y2, t)` likho (Python aur C me: `count_walks`).
