Sunita tai ka page ghar ka order **do keys me rakhta hai jo saath ki hain**. Do writes ke beech phone band ho sakta hai ya bhar sakta hai. **`script.js` likho** taaki order kabhi aadha na ho.

`tiffin-menu` me `{"version":4,"menu":"Rajma chawal"}` hai, `tiffin-people` me `{"version":4,"people":3}`.

**`openOrder()`** un par tabhi bharosa karta hai jab dono JSON hon aur `version` me **same number** ho. Warna roz ka order dikhata hai: `Dal roti`, `2` log.

**`#save`** dono ko agle version ke saath likhta hai, ya `1` ke saath agar page bina bharose wali jodi ke khula. `setItem` throw kare to dono keys me **theek wahi rahe jo pehle tha** (ya wo na bane). Screen ki choices rehti hain, aur agla save wahi number leta hai.

**`#status`** kehta hai:

- `Saved order: version 4` bharosa ho ya abhi save hua ho
- `Nothing saved yet` dono keys na hon to
- `Saved order damaged, showing the usual one` baaki kisi bhi jodi par
- `Not saved yet` choice badalne par
- `Not saved: this phone is full` jab save na ho paye

`#less` aur `#more` `#people` ko badalte hain, `1` se `6` tak. Kinare par wo button disabled hota hai, aur wahi press focus doosre par le jaata hai.

Read-only phone buttons storage bharkar `openOrder()` bulate hain. Studio ka preview dobara khulne par use bhool jaata hai; Submit nahi bhoolta.

**Example.** "Phone that went off" me versions 8 aur 7 hain: 2 logon ka Dal roti.
