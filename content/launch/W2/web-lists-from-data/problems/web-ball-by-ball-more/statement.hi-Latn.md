Gully ka final aakhri ball tak gaya. **`script.js` likho** taaki commentary thodi-thodi lines karke aaye. Balls `data.js` ke `BALLS` me hain, sabse nayi sabse pehle (file fixed hai).

**Ek line.** `#balls` me dikhne wali har ball ka ek `<li>` hai, `BALLS` ke order me: over ek `<strong>` me, ek space aur text, jaise `<strong>2.3</strong> Imran to Naveen, OUT! Caught behind`. Uski class ball ka `kind` hai, aur us par `tabindex="-1"` hai.

**Button.** Page paanch lines ke saath khulta hai. `#more` unke neeche agli paanch lines jodta hai, ya kam bachi ho to kam, aur wahi number batata hai: `Show 5 more`, `Show 3 more`. Kuch na bache to wo `hidden` hai.

**Focus.** `#more` par click ke baad focus **nayi** lines me se pehli par hai, taaki keyboard wala insaan wahin se aage padhe.

**Filter.** `#filter` ke radio buttons sirf ek `kind` ki balls chhodte hain; `all` har ball chhodta hai. Har badlaav phir se paanch lines se shuru hota hai aur focus ko nahi hilata. Aisi koi ball na ho to `#empty` kehta hai `No ball of this kind`; warna usme koi text nahi hai.

**Example.** `Only boundaries` 8 me se paanch lines dikhata hai aur `Show 3 more`. Ek click ke baad saari 8 wahan hain, chhathi par focus hai aur button gayab hai.
