`n` students ek seedhi line par khade hain, student `i` position `x[i]` metre par, aur `x[1] ≤ x[2] ≤ … ≤ x[n]`. Kai students ek hi jagah par ho sakte hain.

Aakhir me har do padosiyon ke beech **kam se kam** `d` metre hona chahiye: student `i + 1` student `i` se kam se kam `d` metre aage ho. Students ek doosre ko paar nahi kar sakte.

Sab ek saath chalna shuru karte hain. Har koi aage ya peeche chal sakta hai, zyada se zyada 1 metre per second, aur kahin bhi ruk sakta hai, metre ke hisse par bhi. **Flag bearers** ko bilkul nahi hilna hai.

**Sabse kam time `T` (seconds) nikaalo jisme saare gap theek ho sakein, aur `2 × T` lautao.** Ye hamesha poora number hota hai. Agar kitne bhi time me na ho sake to `-1` lautao.

Function `twiceShortestTime(n, d, x, flag)` likho (Python aur C me: `twice_shortest_time`), jahan `flag[i]` flag bearer ke liye `1` aur baaki ke liye `0` hai.
