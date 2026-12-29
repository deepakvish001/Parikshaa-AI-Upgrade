**`index.html` aur `script.js` badlo** taaki gas booking ka har message sunai de. Abhi messages ek chup paragraph `#note` me jaate hain.

Gehra box `What is heard` screen reader ka chhota model hai. Wo sirf un regions ko jaanta hai jo page khulte waqt HTML me hain aur chhupe nahi. Region ka text badle to bolta hai.

**`#note` ki jagah do regions**

- `#done` `role="status"`: achhi khabar reader ke khaali hone tak rukti hai.
- `#problem` `role="alert"`: inkaar beech me tokta hai.
- Dono `index.html` me, khaali aur bina chhupe. Script sirf text badalti hai.

| Kya hua | Region | Text |
|---|---|---|
| booking | `#done` | `Booking 1 is done for 482913` |
| theek 6 digits nahi | `#problem` | `Try 1: the number needs 6 digits` |
| number sahi, cylinder khatam | `#problem` | `Try 1: no cylinder is left today` |

- Ek region bole to doosra khaali.
- Wahi galti do baar ho to do baar sunai de. To lagataar har inkaar ginti badhaye, wajah jo bhi ho: `Try 1`, `Try 2`. Booking ke baad phir `1` se.

**Example.** Khaali field, `Book a cylinder` par do click: `#problem` me `Try 1: …`, phir `Try 2: …`. `482913` book karo: `#problem` khaali, `#done` bolta hai.
