Aaj ek chhote station par `n` trains aani hain. Train `i` me `a[i]` coaches hain. Wo ek-ek karke **random order** me aati hain, aur har order barabar chance wala hai.

Announcer tabhi bolta hai jab aane wali train **pehle aayi har train se strictly lambi** ho. Isliye pehli train par wo hamesha bolta hai. Bolte waqt wo us train ke coaches ki ginti padhta hai.

**Wo jitne numbers padhta hai, unke sum ki expected value batao.** Barabar length wali do trains phir bhi do alag trains hain.

Ye value ek fraction `P/Q` hai. `P * Q^(-1)` modulo 1000000007 print karo.

Function `announcedCoaches(n, a)` likho (Python aur C me: `announced_coaches`) jo ye number lautaye.
