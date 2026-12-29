30 moves hain, number `0` se `29`. Har player ke liye ek number milta hai: uska bit `b` `1` hai agar player ko move `b` aati hai.

**Aakhir me saare players ko theek ek jaisi moves aani chahiye.** Tum do kaam kar sakte ho:

- Ek player ko ek move **sikhana**. Iska cost `1` hai.
- Team ki playbook se ek move **hata dena**. Phir use koi player use nahi karta. Iska cost `p` hai, chahe kitne bhi players ko wo aati ho.

**Sabse kam total cost batao.**

Function `minEffort(moves, p)` likho (Python aur C me: `min_effort`) jo ye cost lautaye.
