Ek sorting hub me `n` shelves hain, har ek par ek parcel. Har raat saare parcels ek saath chalte hain: shelf `u` wala parcel shelf `p[u]` par jaata hai. Saare numbers `p[1..n]` alag hain. Pehli shaam ko raat `0` kaho.

Ek courier `q` sawaal poochta hai. Ek sawaal me chaar numbers `a x b y` hain. Ye us parcel ke baare me hai jo shelf `a` se shuru hota hai, aur us parcel ke baare me jo shelf `b` se shuru hota hai (`a = b` bhi ho sakta hai).

**Har sawaal ke liye wo sabse chhoti raat `t ≥ 0` batao jis par pehla parcel shelf `x` par ho aur usi raat doosra parcel shelf `y` par ho. Aisi koi raat na ho to jawab `-1` hai.**

Function `meetingNights(n, p, asks)` likho (Python aur C me: `meeting_nights`) jo jawab sawaalon ke kram me lautaye.
