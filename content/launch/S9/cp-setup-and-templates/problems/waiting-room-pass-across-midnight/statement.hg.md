Ek station ka waiting room minute ke hisaab se pass bechta hai. Clock time `b` par khareeda pass `d` minute tak chalta hai. Guard use clock time `c` par check karta hai. Clock `00:00` se `23:59` tak `HH:MM` dikhati hai. Check kabhi khareedne se pehle nahi hota, aur khareedne ke **24 ghante se kam** baad hota hai.

Isliye agar `c`, `b` se pehle ka dikhe, to beech me midnight nikal chuki hai.

**Har check ke liye batao ki pass par kitne minute bache hain.** Theek `d` minute istemaal hua pass abhi bhi sahi hai aur us par `0` minute bache hain. Agar `d` se zyada minute nikal gaye hain, to `-1` print karo.

Function `passLeft(cases)` likho (Python aur C me: `pass_left`). Har case me `b` aur `c` midnight ke baad ke minute hain, aur `d`.
