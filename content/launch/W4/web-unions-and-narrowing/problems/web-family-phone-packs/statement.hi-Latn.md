Do parivaar apne saare phone packs ek page par rakhte hain, taaki safar me kisi ka data khatam na ho. **`pack.ts` me function `packText` likho**, jo ek insaan ke naam ke neeche ki line deta hai. Baaki files fixed hain.

Pehle `members.ts` kholo. Ho sakta hai member ke paas `pack` ho hi na, aur ho sakta hai pack me abhi `gbLeft` na ho. Line me hamesha wahi do hisse hote hain:

`GB left: 1.5, days left: 12`

- Jo number gayab hai, uski jagah `not known` likho. Dadaji ke phone ne abhi apna data nahi bataya: `GB left: not known, days left: 20`.
- Pack na ho to dono numbers gayab hain: `GB left: not known, days left: not known`.
- `0` bhi baaki numbers jaisa number hai, aur yahan sabse kaam ka. Saara data khatam: `GB left: 0, days left: 9`. Aakhri din: `GB left: 6, days left: 0`.

**Types sahi baithne chahiye.** Jo file milti hai usme type error hai, aur ek card abhi se `undefined` kehta hai. Jab tak error hai, Submit pass nahi hota. Use chhupao mat: `pack.ts` me na `any`, na `as`, na `@ts-` comment, aur kisi value ke baad `!` nahi.

**Example.** **Verma** parivaar ke teen cards hain. Rohit ka card kehta hai `GB left: 24, days left: 3`.
