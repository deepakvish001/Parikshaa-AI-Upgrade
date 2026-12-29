**Har din ke column wale board ke liye `script.js` likho.** `work.js` `days` aur unke `cards` deta hai. Har card `#card` se draw karo; chaar buttons ke naam jaise `Up: Paint the gate`. `#who` select sirf ek insaan (`by`) ke cards dikhata hai.

**Moves**

- `Up` card ko **upar ke sabse paas dikhte card ke theek pehle**, `Down` neeche wale ke theek baad. Baaki ka order wahi.
- `Earlier`/`Later` pehle/baad wale din ke bilkul aakhir me.
- Din me `room` se zyada cards nahi, chhupe bhi gine.
- Jo move na ho wo kuch na badle. `#note` `Thursday is full`, ya `Cannot go further` (aisa din ya dikhta card nahi).

Har din ka **`.count`** dikhte aur kul: `2 of 5`.

**`#undo`** har press par ek move wapas, naye se pehle tak. Har card theek purani jagah, `#who` kuch bhi ho. Mana hue moves nahi gine. Kuch na bache to `#note` `Nothing to undo`.

**Focus**

- Move ke baad (hua ya mana): usi card ka wahi button.
- Undo ke baad: us move wala button, na dikhe to `#undo`.

Chale hue move/undo ke baad `#note` khaali. Koi button disabled nahi.

**Example.** Friday: tents (Raju), lights, wheel, plots (Raju), tanks. Sirf Raju dikhe to plots par `Up`: plots, tents, lights, wheel, tanks.
