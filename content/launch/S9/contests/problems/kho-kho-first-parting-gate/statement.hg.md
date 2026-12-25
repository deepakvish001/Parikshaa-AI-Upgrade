Coach Meena ne kho-kho runners ke liye ek warm-up lane banayi hai. Lane me 30 gate hain, number `0` se `29`. Har runner ke band par ek code hai. Gate `g` par runner **left** jaata hai agar code ka bit `g` `0` hai, aur **right** agar wo `1` hai. Bit `0` sabse neeche wala bit hai, isliye gate `0` pehle aata hai.

Do runners saath shuru karte hain. Wo tab tak saath rehte hain jab tak kisi gate par alag raaste na le lein. Agar ye gate `g` hai, to us pair ko `2^g` points milte hain. Same code wale do runners kabhi alag nahi hote, unke pair ko `0` milta hai.

**Runners ke saare pairs ke total points nikaalo.**

Function `splitScore(codes)` likho (Python aur C me: `split_score`) jo ye total lautaye.
