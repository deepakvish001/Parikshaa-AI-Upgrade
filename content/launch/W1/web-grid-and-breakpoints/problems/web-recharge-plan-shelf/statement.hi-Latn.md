**`style.css` me dono shelves (`.shelf`) ka layout likho.** HTML pakka hai.

| Screen ki width | Ek row me cards (`.plan`) |
|---|---|
| 600 px se kam | 1 |
| 600 px se 959 px | 2 |
| 960 px ya zyada | 4 |

Cards barabar chaude, `24px` door, side aur neeche.

Card me order: `.name`, `.price`, `.offer`, `.perks`, `.small`, `.choose`. **Cards ki ek row me har hissa sab cards me ek hi line se shuru ho**, aur `.choose` buttons aur cards khatam bhi ek line par.

- Do hisson ke beech `10px`, row me us hisse ke sabse lambe text se naapa. Har row apna naap le; kuch na chadhe.
- Kuch cards me `.offer` nahi. Padosi me ho to jagah khaali rahe aur baaki apni line par. Row me kisi me na ho to thodi extra jagah chalegi.

Card ke states:

- radio checked: background `#fff3e8`, border colour `#e4572e`
- radio par keyboard focus: poore card par outline, `3px`, solid, `#12263a`

Example: 1024 px par Student Saver me offer nahi, phir bhi uski list Daily Lite wali line par hi shuru.
