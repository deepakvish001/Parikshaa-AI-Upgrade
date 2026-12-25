Ek ticket counter par `n` token ek line me hain. Token `i` par number `a[i]` likha hai. Clerk ek window ke saath khelti hai: position `l` se position `r` tak ke token ek dabbe me daalti hai. Phir, jab tak dabbe me do ya zyada token hain, wo koi bhi do nikaalti hai, jinke number `x` aur `y` hain. Unhe phenk kar ek naya token daalti hai. Uska number ya to `x + y` hota hai ya `|x − y|`, aur har baar ye wo khud chunti hai.

**Har window ke liye batao ki aakhri token ka number odd hai ya even.** Ye saabit ho sakta hai ki uske choices se ye kabhi nahi badalta. Har window original line se dobara shuru hoti hai.

Function `lastTokenParity(a, queries)` likho (Python aur C me: `last_token_parity`) jo ek string lautaye jisme har window ka ek letter ho: odd ke liye `O`, even ke liye `E`.
