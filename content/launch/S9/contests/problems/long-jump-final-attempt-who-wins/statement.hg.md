Long jump final me `n` athletes hain, bib number `1` se `n` tak. Athlete `i` ka ab tak ka best jump `b[i]` aur second best jump `c[i]` hai, centimetre me. Value `0` ka matlab hai aisa koi jump nahi.

Har athlete ka ek attempt bacha hai. Usme athlete `i` `0` se `m[i]` tak koi bhi poori length jump kar sakta hai. `0` ka jump foul hai aur kuch nahi badalta.

Saare attempts ke baad ranking best jump se hoti hai. Do athletes ka best same ho to bada second best jeetta hai. Dono same hon to chhota bib number jeetta hai.

**Wo saare athletes batao jo abhi bhi jeet sakte hain**, yaani final attempts ke kam se kam ek possible set me sabse upar rank hote hain.

Function `canStillWin(n, b, c, m)` likho (Python aur C me: `can_still_win`) jo unke bib numbers badhte order me lautaye.
