Sharma Gas Agency par aap apna consumer number likhte ho aur cylinder book karte ho. Booking chalti hai, par uske message ek chup paragraph, `#note`, me jaate hain. Page ko sunne wale ko kuch sunaai nahi deta. **`index.html` aur `script.js` badlo** taaki har message sunaai de.

Gehra box, `What is heard`, screen reader ka ek chhota model hai. Wo sirf un regions ko jaanta hai jo page khulte waqt HTML me hain aur chhupe nahi hain. Region ka text badalta hai to wo use bolta hai.

**`#note` ki jagah do regions**

- `#done` par `role="status"` hai: achhi khabar reader ke khaali hone tak rukti hai.
- `#problem` par `role="alert"` hai: inkaar beech me tokta hai.
- Dono `index.html` me hain, khaali aur bina chhupe. Script sirf unka text badalti hai.

**Wo kya kehte hain**

| Kya hua | Region | Text |
|---|---|---|
| booking hui | `#done` | `Booking 1 is done for 482913` |
| theek 6 digits nahi | `#problem` | `Try 1: the number needs 6 digits` |
| number sahi, par cylinder khatam | `#problem` | `Try 1: no cylinder is left today` |

- Jab ek region bolta hai, doosra khaali ho jaata hai.
- Wahi galti do baar ho to do baar sunaai deni chahiye. Isliye lagaataar har inkaar ginti badhata hai, wajah jo bhi ho: `Try 1`, `Try 2`. Booking ke baad tries phir `1` se shuru hote hain.

**Example.** Khaali field, `Book a cylinder` par do click: `#problem` kehta hai `Try 1: …`, phir `Try 2: …`. `482913` likho aur book karo: `#problem` khaali hai aur `#done` bolta hai.
