String `s` spots ki ek line dikhati hai: `1` matlab spot par player hai aur `0` matlab spot khaali hai. Lambai `m` ki ek target string `t` bhi di hai.

Ek move: saath-saath baithe do players apne bagal wale khaali spot ke upar se ek saath koodte hain. Yaani teen spots `110`, `011` ban sakte hain, aur `011`, `110`. Aur koi move nahi hai.

**Stretch** matlab `s` ke lagataar `m` spots. Stretch achha hai agar kuch moves (shayad zero), sirf stretch ke andar karke, wo `t` ban jaaye. Har stretch alag se, `s` se shuru karke, try hota hai.

**Achhe stretches ki ginti batao.**

Function `countStretches(s, t)` likho (Python aur C me: `count_stretches`) jo ginti lautaye.
