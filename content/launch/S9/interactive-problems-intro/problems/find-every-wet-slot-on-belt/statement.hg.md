Baarish ke baad godown ki belt me slots `1` se `n` tak hain, aur kuch geele hain. Ek sensor poora hissa check kar sakta hai: `scan(l, r)` batata hai ki `l` se `r` tak **kitne** slots geele hain.

**Saare geele slots badhte kram me batao.** Maan lo poori belt par `d` geele slots hain, aur `H` wo sabse chhota number hai jiske liye `2^H ≥ n`. `scan` ko zyada se zyada `1 + min(1, d) + min(2, d) + min(4, d) + ... + min(2^(H-1), d)` baar call kar sakte ho. Yaani budget `1` hai, plus `0` se `H - 1` tak har `h` ke liye ek term `min(2^h, d)`. Ek aur call par `Too many questions` print hota hai aur program ruk jaata hai.

Function `wetSlots(n)` likho (Python aur C me: `wet_slots`) jo geele slots lautaye.
