Ek goods train ko track ke `n` sections ek ke baad ek paar karne hain. Section `i` ki lambai `d[i]` units hai. Uske shuru me ek signal hai jo sirf un minutes par green hota hai jo `p[i]` ke multiples hain (minute `0`, `p[i]`, `2·p[i]` aur aage).

Driver poore safar ke liye ek hi whole number `v` chunta hai, yaani speed. Section `i` paar karne me train ko `d[i] / v` minute lagte hain, **upar round karke**. Signal `i` par train green minute tak rukti hai aur turant chal deti hai. Agar wo theek green minute par pahunche, to rukti nahi.

Minute `0` par train signal `1` par khadi hai. **Wo sabse chhoti speed `v` batao jisse train section `n` ke end par minute `H` tak ya usse pehle pahunch jaaye.** Agar kisi bhi speed se ye nahi ho sakta, to jawab `-1` hai.

Function `minSpeed(H, d, p)` likho (Python aur C me: `min_speed`) jo ye speed lautaye.
