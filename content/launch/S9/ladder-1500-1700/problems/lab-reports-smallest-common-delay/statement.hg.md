Ek pathology lab ko aaj `n` tests chalane hain. Uske paas ek machine hai, jo ek baar me ek test chalati hai, minute `0` se. Test `i` normally `p[i]` minute leta hai aur minute `d[i]` tak dene ka vaada hai.

Lab paisa dekar test tez kar sakti hai: test `i` se kaata har minute `c[i]` rupaye ka hai, par test `q[i]` minute se kam nahi le sakta. Lab kul **zyada se zyada `money` rupaye** kharch kar sakti hai.

Lab ek delay `x` announce karegi: tab har test `i` ko minute `d[i] + x` tak khatam hona chahiye.

**Sabse chhota poora number `x ≥ 0` batao jis par lab ye saare time nibha sakti hai.** Tests ka order aur kitne minute kaatne hain (poore minute), ye tum chunte ho.

Function `smallestDelay(tests, money)` likho (Python aur C me: `smallest_delay`).
