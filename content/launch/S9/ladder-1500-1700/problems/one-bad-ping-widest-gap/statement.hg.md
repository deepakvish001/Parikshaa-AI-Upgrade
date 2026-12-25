Ek ambulance tracker sirf `start + m * d` minute wale moments par ping bhejta hai, jahan `d` uska fixed gap hai aur `m` ek whole number. Wo kai moments chhod sakta hai, to do pings door door ho sakte hain. Do pings ek hi minute ke bhi ho sakte hain.

Control room ke paas `n` ping times `t` hain, aane ke order me, hamesha sorted nahi. Inme **zyada se zyada ek** galat hai: network fault ne use koi bhi random time de diya. `start` kisi ko pata nahi.

**Wo sabse bada gap `d` batao jo zyada se zyada ek ping chhod kar saare pings par fit ho.** Agar sabse bada koi nahi (ek ping tak ignore karne par baaki sab ek hi minute dikhate hain), to jawab `0` do.

Function `widestGap(n, t)` likho (Python aur C me: `widest_gap`) jo ye number lautaye.
