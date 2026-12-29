`n` coach ek ring banate hain: coach `i`, coach `i+1` ke bagal me hai, aur coach `n`, coach `1` ke bagal me. Coach `i` me abhi `a[i]` bags hain, aur usme `b[i]` bags hone chahiye.

Ek **team move** me ek bag kisi bhi coach se agle coach me **clockwise** jaata hai (`i` se `i+1`), aur usi waqt doosra bag kisi bhi coach se agle coach me **anticlockwise** (`i` se `i−1`). Team moves free hain.

Ek **solo carry** ek bag ko padosi coach me le jaata hai, kisi bhi disha me. Har solo carry ka ek rupaya lagta hai.

**`a` se `b` tak pahunchne ke liye kam se kam kitne rupaye lagenge?** Team moves aur solo carries kisi bhi order me mila sakte ho. Agar ye kabhi ho hi nahi sakta, to jawab `-1` hai.

Function `soloCarries(a, b)` likho (Python aur C me: `solo_carries`) jo ye number lautaye.
