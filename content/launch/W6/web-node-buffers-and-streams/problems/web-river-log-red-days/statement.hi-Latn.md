Dam ke neeche laga gauge har 20 second me nadi ka level likhta hai. Baarish ke baad engineers jaanna chahte hain ki sabse lamba waqt kaun sa tha jisme ek bhi achha din nahi aaya. **`red-days.js` me `longestRed(file)` likho.** Wo `{ days, from }` ka promise deta hai: red days ka sabse lamba run kitne din ka hai, aur uska pehla din text me.

**Log**

- `day 2026-07-01` se ek din shuru hota hai. Din order me hain, beech ka koi din chhoota nahi hai.
- Baaki har line ek reading hai, red mark ke hisaab se centimetre me: `-40` uske neeche hai, `3` upar. `0` theek mark par hai.
- Lines `\n` ya `\r\n` par khatam hoti hain, aakhri line shayad kisi par nahi. Kuch lines khaali ho sakti hain.

**Rules**

- Din red hai agar uski kam se kam ek reading mark ke **upar** hai. Jis din ki koi reading nahi, wo red nahi hai.
- Do barabar runs me se pehle wala ginta hai.
- Ek bhi red day nahi: `{ days: 0, from: null }`.

**Size.** Program ke paas apni values ke liye 32 MB memory hai. `year.txt` me, jise `main.js` maangne par khud likhta hai, dedh million lines hain. Sab ek saath usme nahi aati.

**Example.** `node main.js july.txt` ye print karta hai

```
longest red run: 2, from 2026-07-03
```
