Godown ki ek shelf par `n` parcels line me rakhe hain. Parcel `i` ka weight `a[i]` hai. Ek helper shelf ko **zyada se zyada ek baar** theek kar sakta hai: wo paas paas ki jagahon ka ek block chunta hai aur us block ke parcels ko weight ke order me rakhta hai, sabse halka left me. Baaki parcels wahin rehte hain.

Row ko uske weights ki list se padha jaata hai, isliye barabar weight wale parcels me fark nahi kiya ja sakta. **Helper ke kaam ke baad shelf par kitni alag rows ho sakti hain?** Jisme kuch nahi badla wo row bhi ginti me hai.

Function `countRows(n, a)` likho (Python aur C me: `count_rows`) jo ye number lautaye.
