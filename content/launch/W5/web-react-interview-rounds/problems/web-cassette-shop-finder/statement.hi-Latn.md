Is cassette shop me tum ek word likhte ho aur store room batata hai ki uske paas kaun se songs hain. Abhi har letter poocha jaata hai, aur der se aaye answers list ko bigaad dete hain. **`finder.tsx` poora karo.** Baaki files fixed hain. Uska markup, ids aur classes waise hi rakho.

**Kab poochna hai**

- 2 letters se poocho, aakhri key ke 400 ms baad. Enter turant poochta hai. Uske baad na wo 400 ms phir poochte hain, na doosra Enter.
- Capitals aur kinaare ke spaces se koi fark nahi padta.
- Jis word ka answer mil chuka, uske songs turant dikhte hain aur wo phir nahi poocha jaata.
- Sirf us word ka answer dikhta hai jo field me hai, chaahe aakhir me koi bhi aaye.

**`#state` kya kehta hai**

- Field khaali ho to `Write a song or a film`, ek letter par `Write 2 letters or more`. Dono me list khaali hai.
- Badalne se answer tak `Looking…`. Pehle wale songs rehte hain, aur `#songs` par `aria-busy="true"` hota hai, warna `"false"`.
- `1 song found`, `3 songs found`, ya `No such song`.
- `The store room did not answer`, khaali list aur button **Try again** ke saath. Wo turant poochta hai aur focus field me rakhta hai. Failure yaad nahi rakha jaata: wahi word baad me likho to phir poocha jaata hai.

**Keys aur slip**

- ArrowDown field se pehle song par jaata hai aur phir agle par, ArrowUp waapas, pehle song se field me. Aakhri song par rukna hai.
- Song par Enter ya click use slip par rakhta hai, sirf ek baar.
- Field me ya song par Escape field khaali karta hai aur focus wahin rakhta hai. Raaste me jo answer hai wo phir kuch nahi badalta.
- Jis song par focus hai wo list se chala jaaye, to focus field me jaata hai.

Practice ke liye neeche **Stop the clock** par tick karo (`time.js`): tab timers rukte hain, aur waqt sirf **200 ms later** aur **1 second later** se aage badhta hai. Ye dono focus ko wahin rehne dete hain jahan wo hai.

Type error ke saath Submit pass nahi hota.

**Example.** `ra` likho aur Enter dabao, phir `gini` jodo aur Enter dabao. `ragini` ke songs pehle aate hain aur wahi rehte hain: `3 songs found`. Store room se 2 baar poocha gaya.
