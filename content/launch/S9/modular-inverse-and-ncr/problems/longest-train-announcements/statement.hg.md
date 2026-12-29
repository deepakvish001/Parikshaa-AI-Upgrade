`n` trains hain, aur train `i` me `a[i]` coaches hain. Wo ek-ek karke **random order** me aati hain, aur har order barabar chance wala hai.

Train ka announcement tabhi hota hai jab wo **pehle aayi har train se strictly lambi** ho. Isliye pehli train ka hamesha hota hai, aur uske coaches ki ginti padhi jaati hai.

**Padhe gaye saare numbers ke sum ki expected value batao.** Barabar length wali do trains phir bhi do alag trains hain.

Ye value ek fraction `P/Q` hai. `P * Q^(-1)` modulo 1000000007 print karo.

Function `announcedCoaches(n, a)` likho (Python aur C me: `announced_coaches`) jo ye number lautaye.
