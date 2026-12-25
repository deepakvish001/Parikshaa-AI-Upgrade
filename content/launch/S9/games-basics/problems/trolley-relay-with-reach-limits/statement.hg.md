Ek lambi aisle me `n` shelves hain, number `1` se `n` tak. Ek trolley kisi shelf par khadi hai aur do workers use baari-baari aage dhakelte hain. Shelf `i` se worker use kisi bhi shelf `j` par le ja sakta hai jahan `i + lo[i] ≤ j ≤ i + hi[i]` aur `j ≤ n` ho. Jis worker ke paas koi allowed push nahi, wo **haar jaata hai**. Dono apna best khelte hain.

**Batao ki kitni starting shelves pehle chalne wale worker ke liye jeetne wali hain, aur trolley shelf `1` se shuru ho to use sabse chhoti kis shelf par dhakelna chahiye.** Jeetne wala push wo hai jiske baad doosra worker pakka haarta hai. Agar shelf `1` jeetne wali nahi, to doosra number `-1` hai.

Function `trolleyGame(lo, hi)` likho (Python aur C me: `trolley_game`) jo dono numbers lautaye.
