`n` tests hain aur ek machine, jo ek baar me ek test chalati hai, minute `0` se. Test `i` normally `p[i]` minute leta hai aur minute `d[i]` tak dene ka vaada hai.

Test `i` se kaata har minute `c[i]` rupaye ka hai, par test `q[i]` minute se kam nahi le sakta. Kul **zyada se zyada `money` rupaye** kharch kar sakte ho.

Ek delay `x` ke saath har test `i` ko minute `d[i] + x` tak khatam hona chahiye.

**Sabse chhota poora number `x ≥ 0` batao jis par ye saare time nibh sakte hain.** Tests ka order aur kitne minute kaatne hain (poore minute), ye tum chunte ho.

Function `smallestDelay(tests, money)` likho (Python aur C me: `smallest_delay`).
