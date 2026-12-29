**`style.css` me page khud steps ko number de aur unke minutes dikhaye.** HTML pakka hai, usme step number nahi. Har `.part` me list `.steps` aur `.step` items. (Recipe me do parts aur pandrah steps.)

**Number** `.step::before` me:

- Part ka number, dot, aur us part me step ka number: `1.1`, `1.2` … `1.10`, phir `2.1` … `2.5`.
- Part diye CSS ke counter `part` se pehle se gina jaata hai. Steps ko `step` counter se gino.
- Aakhri digit ke baad kuch nahi.

**Time** `.step::after` me:

- Step ka `data-min`, space, aur `min`. Minutes HTML se padhe jaayen, CSS me type nahi.
- `data-min` bina step ka time label bilkul nahi, khaali bhi nahi.

Labels ka look diya hai. Har label apne text jitna, to `1.10` `1.9` se chauda. 320 px se upar sideways scroll nahi.

Jaise, pehla step: `1.1`, "Wash the chana dal and soak it.", `30 min`. Teesra `1.3`, bina time.
