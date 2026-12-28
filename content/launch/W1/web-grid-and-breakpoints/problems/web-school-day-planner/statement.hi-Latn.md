Guhagar ka school har class ke liye hafte ka plan banata hai. **`style.css` me plans ka layout likho.** HTML pakka hai: har list `.plan` ek box `.scroll` me hai. Uske items din ke hisaab se aate hain, ek period ke baad doosra: pehle paanch `.day` naam, phir periods.

- Paanch barabar columns, har din ka ek, plan ko bharte hain. Items ke beech `8px` jagah hai, side me bhi aur neeche bhi.
- `double` class wala item do periods chalta hai: wo do rows aur unke beech ki jagah jitna ooncha hai. Baaki items apne hi din ke neeche rehte hain.
- `wide` class wala item paanchon dinon ke aar-paar jaata hai.
- Koi din `112px` se patla nahi hota. Agar paanch din na aayein, to box `.scroll` khud sideways scroll hota hai. Page kabhi nahi hota, 320 px aur usse badi width par. Agar aa jaayein, to kuch scroll nahi hota.

Yahi rules dono plans par chalne chahiye: lunch aur lambe periods alag-alag rows me aate hain.

**Example:** class 8 B me "Science lab" Tuesday ke neeche hai, "Maths" ke paas aur neeche wali row me "English" ke bhi paas. "Lunch and hand wash" Monday se Friday tak jaata hai. 375 px ke phone par har din `112px` chauda hai.
