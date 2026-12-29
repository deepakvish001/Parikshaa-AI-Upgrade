`n` athletes hain, bib number `1` se `n`. Athlete `i` ka best jump `b[i]` aur second best jump `c[i]` hai, centimetre me; `0` matlab aisa koi jump nahi.

Har ek ka ek attempt bacha hai, jisme athlete `i` `0` se `m[i]` tak koi bhi poori length jump kar sakta hai. `0` ka jump foul hai aur kuch nahi badalta.

Ranking best jump se hoti hai. Do athletes ka best same ho to bada second best jeetta hai. Dono same hon to chhota bib number jeetta hai.

**Wo saare athletes batao jo abhi bhi jeet sakte hain**, yaani final attempts ke kam se kam ek possible set me sabse upar rank hote hain.

Function `canStillWin(n, b, c, m)` likho (Python aur C me: `can_still_win`) jo unke bib numbers badhte order me lautaye.
