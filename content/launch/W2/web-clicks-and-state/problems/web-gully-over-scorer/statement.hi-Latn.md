**`script.js` likho** taaki buttons chhe balls ke over ka score rakhen aur `Undo` balls wapas le.

`data.js` ke `BATTERS` me naam. Pehle do shuru karte hain, `Ravi` strike par.

**Har `.ball` button** ek ball jodta hai:

- `0` se `6`: utne runs. `1` ya `3` ke baad batters jagah badlein, doosra strike par.
- `Out`: ek wicket. `BATTERS` ka agla naam strike par.
- `Wide`: 1 run, par chhe balls me nahi. Strike wahi.

**Board**

- `#score` `5 for 1` (runs, wickets), `#count` `3 of 6 balls`, `#strike` `Meena is on strike`.
- `#log` me har ball ka `li`, wide bhi, button ke text ke saath.
- Chhe gini balls ke baad saare `.ball` `disabled`. Aur kuch nahi badalta.

**`#undo`** aakhri ball aur uska poora asar wapas: runs, wicket, count, strike. Baar baar, shuru tak. `disabled` sirf jab koi ball na ho.

**Example.** `1`, `Out`, `4`: `5 for 1`, `3 of 6 balls`, `Meena is on strike`. Do undo: `1 for 0`, `1 of 6 balls`, `Imran is on strike`.
