Ek lane me 30 gate hain, number `0` se `29`, aur har runner ka ek code hai. Gate `g` par runner **left** jaata hai agar code ka bit `g` `0` hai, aur **right** agar wo `1` hai. Bit matlab binary ka ek digit; bit `0` sabse neeche wala hai, isliye gate `0` pehle aata hai.

Do runners saath shuru karte hain aur tab tak saath rehte hain jab tak kisi gate par alag raaste na le lein. Agar ye gate `g` hai, to us pair ko `2^g` points milte hain. Same code wale do runners kabhi alag nahi hote, unke pair ko `0` milta hai.

**Runners ke saare pairs ke total points nikaalo.**

Function `splitScore(codes)` likho (Python aur C me: `split_score`) jo ye total lautaye.
