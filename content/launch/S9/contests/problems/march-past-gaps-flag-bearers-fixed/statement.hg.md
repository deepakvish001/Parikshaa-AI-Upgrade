March past se pehle `n` students ek lambi seedhi line par khade hain. Student `i` position `x[i]` metre par hai. Unke number khade hone ke kram me hain, to `x[1] ≤ x[2] ≤ … ≤ x[n]`. Kai students ek hi jagah par bheed laga kar khade ho sakte hain.

Coach chahte hain ki har do padosiyon ke beech **kam se kam** `d` metre ho: student `i + 1` aakhir me student `i` se kam se kam `d` metre aage ho. Students ek doosre ko paar nahi kar sakte.

Sab students ek saath chalna shuru karte hain. Har koi aage ya peeche chal sakta hai, zyada se zyada 1 metre per second, aur kahin bhi ruk sakta hai, metre ke hisse par bhi.

Kuch students **flag bearers** hain. Wo pehle se apne chalk ke nishaan par khade hain aur unhe bilkul nahi hilna hai.

**Sabse kam time `T` (seconds) nikaalo jisme saare gap theek ho sakein, aur `2 × T` lautao.** Saabit kiya ja sakta hai ki `2 × T` hamesha poora number hota hai. Agar kitne bhi time me na ho sake to `-1` lautao.

Function `twiceShortestTime(n, d, x, flag)` likho (Python aur C me: `twice_shortest_time`), jahan `flag[i]` flag bearer ke liye `1` aur baaki ke liye `0` hai.
