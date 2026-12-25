Ek tourist train gol track par khadi hai. Uske `n` coach ek ring banate hain: coach `i`, coach `i+1` ke bagal me hai, aur coach `n`, coach `1` ke bagal me. Coach `i` me abhi `a[i]` bags hain, aur guard chahta hai ki usme `b[i]` bags hon.

Do coolie team me kaam karte hain. Ek **team move** me ek coolie kisi bhi coach se ek bag agle coach me **clockwise** le jaata hai (`i` se `i+1`). Usi waqt doosra kisi bhi coach se ek bag agle coach me **anticlockwise** le jaata hai (`i` se `i−1`). Dono do alag bags uthate hain. Team moves free hain.

Ek **solo carry** me ek coolie ek bag padosi coach me le jaata hai, kisi bhi disha me. Har solo carry ka ek rupaya lagta hai.

**`a` se `b` tak pahunchne ke liye kam se kam kitne rupaye lagenge?** Team moves aur solo carries kisi bhi order me mila sakte ho. Agar ye kabhi ho hi nahi sakta, to jawab `-1` hai.

Function `soloCarries(a, b)` likho (Python aur C me: `solo_carries`) jo ye number lautaye.
