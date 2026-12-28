Hamari gali me over chhe balls ka hai, score kisi ko likhna hai. **`script.js` likho** taaki buttons over ka score rakhein aur `Undo` balls wapas le.

`data.js` ki list `BATTERS` me naam hain. Pehle do shuru karte hain, aur `Ravi` strike par hai: batting wahi karta hai.

**Har button `.ball`** ek ball jodta hai:

- `0` se `6`: utne runs. `1` ya `3` ke baad batters jagah badalte hain, doosra strike par aata hai.
- `Out`: ek wicket. `BATTERS` ka agla naam strike par aata hai.
- `Wide`: 1 run, par chhe balls me **nahi** ginti. Strike wahi rehti hai.

**Board**

- `#score` kehta hai `5 for 1` (runs, phir wickets), `#count` kehta hai `3 of 6 balls`, `#strike` kehta hai `Meena is on strike`.
- `#log` me har ball ka ek `li` hai, wide ka bhi, apne button ke text ke saath.
- Chhe gini hui balls ke baad saare `.ball` buttons `disabled` hain. Aur kuch nahi badalta, strike bhi nahi.

**`#undo`** aakhri ball aur uska poora asar wapas leta hai: runs, wicket, count, strike. Ye baar-baar chalta hai, shuruaat tak, aur tabhi `disabled` hai jab koi ball na bache.

**Example.** `1`, `Out`, `4`: board kehta hai `5 for 1`, `3 of 6 balls`, `Meena is on strike`. Do baar undo: `1 for 0`, `1 of 6 balls`, `Imran is on strike`.
