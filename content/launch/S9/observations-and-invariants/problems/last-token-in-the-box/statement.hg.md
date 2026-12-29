`n` token ek line me hain, aur token `i` par number `a[i]` likha hai. Ek window ke liye position `l` se position `r` tak ke token ek dabbe me daalo. Phir, jab tak dabbe me do ya zyada token hain, koi bhi do nikaalo, jinke number `x` aur `y` hain. Unhe phenk kar ek naya token daalo. Uska number ya to `x + y` hota hai ya `|x − y|`, aur har baar ye tum chunte ho.

**Har window ke liye batao ki aakhri token ka number odd hai ya even.** Choices se ye kabhi nahi badalta. Har window original line se dobara shuru hoti hai.

Function `lastTokenParity(a, queries)` likho (Python aur C me: `last_token_parity`) jo ek string lautaye jisme har window ka ek letter ho: odd ke liye `O`, even ke liye `E`.
