Ek gaon apna mela board par plan karta hai, har din ka ek column. **`script.js` likho.** `work.js` se `days` milte hain, apne `cards` ke saath. Har card template `#card` se draw karo; uske chaar buttons ko `Up: Paint the gate` jaise naam milte hain. Select `#who` sirf ek insaan ke cards dikhata hai (`by`).

**Moves**

- `Up` card ko **upar ke sabse paas wale dikhte card ke theek pehle** rakhta hai, `Down` neeche ke sabse paas wale ke theek baad. Baaki apna order rakhte hain.
- `Earlier` aur `Later` use pehle ya baad wale din ke bilkul aakhir me rakhte hain.
- Kisi din me uske `room` se zyada cards kabhi nahi hote, chhupe hue mila kar.
- Jo move ho nahi sakta wo kuch nahi badalta. `#note` kehta hai `Thursday is full`, ya `Cannot go further` agar aisa din ya dikhta card nahi hai.

Har din ka **`.count`** dikhte aur saare batata hai: `2 of 5`.

**`#undo`** har press par ek move wapas leta hai, sabse naye se bilkul pehle tak. Har card theek wahin hota hai jahan tha, `#who` abhi kuch bhi kahe. Mana hue moves nahi gine jaate. Koi na bacha ho to `#note` kehta hai `Nothing to undo`.

**Focus**

- Move ke baad, hua ho ya mana: usi card ka wahi button.
- Undo ke baad: wo button jisne wo move kiya tha, ya `#undo` agar wo abhi nahi dikhta.

Jo move ya undo chal gaya uske baad `#note` khaali hai. Koi button disabled nahi hota.

**Example.** Friday me hain tents (Raju), lights, wheel, plots (Raju), tanks. Sirf Raju ke cards dikh rahe hon to plots par `Up` se milta hai plots, tents, lights, wheel, tanks.
