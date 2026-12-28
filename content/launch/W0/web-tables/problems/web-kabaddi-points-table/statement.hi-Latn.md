Ek kabaddi league apne points badi screen par dikhati hai. Table ke head me chhed hi chhed hain: khaali cells, jo kisi ne sirf jagah bharne ke liye daal diye. **`index.html` me head ko theek karo, taaki har number ko apni team, apna column aur apna group pata ho.** Styles taiyaar hain.

Head ke niyam:

- Pehli row me theek teen cell hain, sab `<th>`: `Team`, `Matches`, `Points`.
- `Team` head ki dono rows dhakta hai aur uspar `scope="col"` hai.
- `Matches` aur `Points` teen-teen column dhakte hain aur unpar `scope="colgroup"` hai.
- Doosri row me theek chhe cell hain, sab `<th>`, `scope="col"` ke saath: `Played`, `Won`, `Lost`, `Raid`, `Tackle`, `Total`.

Baaki table ke niyam:

- Har team ka naam ek `<th>` hai, `scope="row"` ke saath. 24 number apni jagah par `<td>` hi rehte hain.
- `Points after six rounds` table ka `<caption>` banta hai, uska pehla child. Table ke upar wali purani line hat jaati hai.
- Teen `<colgroup>` lines browser ko batati hain ki group kahan shuru aur kahan khatam hota hai. Wo sahi hain; unhe rehne do.

Example: pehli row me `68` dekho. Ab wo `Konkan Kites` ka hai, `Points` ka hai aur `Tackle` ka hai. Aur `Tackle` theek uske upar khada hai, ek column door nahi.
