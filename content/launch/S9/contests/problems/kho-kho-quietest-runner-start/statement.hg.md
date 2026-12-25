Kho-kho drill me ek runner bahut lambi lane ke squares `1, 2, 3, ...` par daudta hai. Runner ek start delay `d` chunta hai, `0` se `D` tak koi poora number. Uske baad daud tay hai: runner square `x` me theek second `x + d` par hota hai.

`n` chasers hain. Chaser `i` squares `l` se `r` par nazar rakhta hai, par sirf second `s` se `e` tak (dono sire shaamil). Chaser runner ko **tag** karta hai agar kisi second runner watched square me ho aur chaser nazar rakh raha ho. Ek chaser zyada se zyada ek baar tag karta hai, aur tag se daud rukti nahi.

**Saare allowed delays me se kam se kam kitne chasers tag kar sakte hain, aur ye ginti dene wala sabse chhota delay kya hai?**

Function `quietStart(watches, D)` likho (Python aur C me: `quiet_start`), jahan har watch `l, r, s, e` hai. Ye tags ki ginti aur delay lautaye.
