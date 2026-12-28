Ek cricket match phone tak chhote pieces mein bheja jaata hai, numbers `1`, `2`, `3` aur aage, har ek mein ek word. Raaste mein pieces late ho sakte hain, do baar aa sakte hain, ya kho sakte hain. Phone par do apps wahi match sunte hain:

- **Radio app** **UDP** use karta hai. UDP har piece ko **aate hi** de deta hai: na rukta hai, na sort karta hai, na copies dhoondhta hai. Chup rehne se thoda shor behtar hai.
- **Text app** **TCP** use karta hai. TCP har piece **ek baar** aur **order mein** deta hai: `1`, phir `2`, phir `3`. Wo kabhi gap ke aage nahi jaata. Jo piece jaldi aa gaya wo tab tak roka jaata hai jab tak usse pehle ke saare pieces na aa jaayein. Jo piece roka hua hai ya diya ja chuka hai, uski copy phenk di jaati hai.

**Class `Listener` likho.** `new Listener()` piece `1` se pehle shuru hota hai. Program har arrival par dono methods call karta hai, aane ke order mein; `number` ek number hai aur `word` ek string:

- `udp(number, word)` un words ka array return karta hai jo radio app ko **is arrival par** milte hain.
- `tcp(number, word)` un words ka array return karta hai jo text app ko **is arrival par** milte hain, order mein. Wo khaali ho sakta hai, aur gap bharne par usme kai words ho sakte hain.

Copy ka word hamesha pehle wale jaisa hota hai, par alag pieces ka word ek jaisa ho sakta hai.

Hum ise aasaan rakhte hain: asli TCP har **byte** ko number deta hai, har piece ko nahi, aur khoya hua hissa dobara bheja jaata hai. Yahan hum sirf wahi dekhte hain jo pahunchta hai.

Class ke aas paas ka program input padhta hai aur words print karta hai.
