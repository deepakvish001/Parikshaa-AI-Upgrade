**`index.html` me table ka head theek karo, taaki har number ko apni team, column aur group pata ho.** Abhi head me jagah bharne wale khaali cells hain. Styles tayyar hain.

Head:

- Pehli row me theek teen cells, sab `<th>`: `Team`, `Matches`, `Points`.
- `Team` head ki dono rows dhakta hai, `scope="col"`.
- `Matches` aur `Points` teen teen columns dhakte hain, `scope="colgroup"`.
- Doosri row me theek chhe cells, sab `<th>`, `scope="col"`: `Played`, `Won`, `Lost`, `Raid`, `Tackle`, `Total`.

Baaki:

- Har team ka naam `<th>` hai, `scope="row"`. 24 numbers apni jagah `<td>` hi.
- `Points after six rounds` table ka `<caption>` banta hai, uska pehla child. Table ke upar wali purani line hatao.
- Teen `<colgroup>` lines sahi hain; rehne do.

Example: pehli row ka `68` ab `Konkan Kites`, `Points` aur `Tackle` ka hai, aur `Tackle` theek uske upar hai.
