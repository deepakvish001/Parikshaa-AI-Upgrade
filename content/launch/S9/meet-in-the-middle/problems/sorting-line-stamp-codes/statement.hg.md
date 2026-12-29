Ek code `s` se shuru hota hai. Wo ek ke baad ek `n` stations se guzarta hai. Station `i` par do me se theek ek operation lagta hai:

- **add**: code `x` ban jaata hai `(x + a_i)` modulo `2^30`;
- **mix**: code `x` ban jaata hai `x XOR b_i`.

Aakhir me code `t` hai, par choices pata nahi.

**Wo settings gino jo `s` ko `t` bana deti hain.** Do settings alag hain agar kam se kam ek station par operation alag ho, chahe wahan dono se same result aata ho.

Function `countSettings(n, s, t, a, b)` likho (Python aur C me: `count_settings`) jo ye ginti lautaye.
