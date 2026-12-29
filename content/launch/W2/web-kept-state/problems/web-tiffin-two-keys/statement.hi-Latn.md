**`script.js` likho** taaki **do jodi wali keys** me rakha order kabhi aadha save na ho.

`tiffin-menu` me `{"version":4,"menu":"Rajma chawal"}`, `tiffin-people` me `{"version":4,"people":3}`.

**`openOrder()`** tabhi maane jab dono JSON hon aur `version` **same number** ho. Warna usual order: `Dal roti`, `2` log.

**`#save`** dono ko agle version se likhe, ya `1` se agar page bina trusted jodi ke khula. `setItem` throw kare to dono keys **pehle jaisi** rahen (ya na banen). Screen ki choices rahen, agla save wahi number.

**`#status`**:

- `Saved order: version 4` trusted ya abhi save
- `Nothing saved yet` dono keys na hon
- `Saved order damaged, showing the usual one` koi aur jodi
- `Not saved yet` choice badalne par
- `Not saved: this phone is full` save fail par

`#less` / `#more` `#people` badalte hain, `1` se `6`. Kinare par button disabled, aur us press par focus doosre par.

Read-only phone buttons storage bharkar `openOrder()` bulate hain. Studio preview dobara khulne par bhoolta hai, Submit nahi.

**Example.** "Phone that went off" me versions 8 aur 7: 2 ke liye Dal roti.
