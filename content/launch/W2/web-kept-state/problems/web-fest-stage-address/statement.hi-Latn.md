**`script.js` likho** taaki address yaad rakhe ki fest ka kaunsa din aur stage khula hai.

Read-only `showProgramme(day, stage)` banata hai, jaise `showProgramme("2", "lawn")`. Din `1`, `2`, `3`; stages `lawn`, `hall`, `steps`.

- **Buttons** (`data-day`, `data-stage`) apna hissa badlein, doosra rakhein. Hash poora, day pehle: `#day=2&stage=hall`. Har change ek history step.
- **Jo dikh raha hai use dabane par** kuch nahi aur step nahi, pehli visit par bhi.
- **Hash badle** (button, link, Back, Forward) to hash wala programme dikhe.
- **Hash ke saath page khule** to wahi dikhe. Hisse kisi bhi order me. Day missing/anjaan ho to `1`, stage ho to `lawn`; doosra hissa rahe. Page khulna address nahi badalta.

Upar ki bar read-only: hash dikhati hai, buttons back/forward.

**Example.** Day 2, phir Hall: `#day=2&stage=hall`. Back: day 2 lawn, phir Back: day 1 lawn, bina hash.
