Ek parcel sorting line me code `s` ke saath aata hai. Wo ek ke baad ek `n` stamping stations se guzarta hai. Station `i` par operator ne lever do me se ek taraf rakha hota hai:

- **add**: code `x` ban jaata hai `(x + a_i)` modulo `2^30`;
- **mix**: code `x` ban jaata hai `x XOR b_i`.

Har station in dono me se theek ek lagata hai. Parcel line se code `t` ke saath nikla, par levers kis taraf the ye kisi ne nahi likha.

**Lever ki wo settings gino jo `s` ko `t` bana deti hain.** Do settings alag hain agar kam se kam ek station ka lever alag taraf ho, chahe us jagah dono taraf se same result aata ho.

Function `countSettings(n, s, t, a, b)` likho (Python aur C me: `count_settings`) jo ye ginti lautaye.
