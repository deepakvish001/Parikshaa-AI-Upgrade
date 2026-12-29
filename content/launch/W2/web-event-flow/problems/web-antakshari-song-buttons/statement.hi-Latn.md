**`script.js` likho** taaki click kiya gaana page par dikhe.

Page par chhe `.song` buttons, har ek me letter badge, gaane ka naam aur film. Yahi button par bhi: `data-song`, `data-film`, `data-next` (agla gaana kis letter se). `index.html` nahi badal sakte.

**Gaane par click ke baad**

- `#now` is form me: `Now singing: Imli Ka Ped (Gaon No. 9). Next letter: D`
- Us button par `aria-pressed="true"`, baaki paanch par `aria-pressed="false"`. `style.css` isi se rang deta hai.

**Click button me kahin bhi ho:** badge, naam, film ya khaali jagah. Button par `Enter` bhi chunta hai.

Chune gaane par click se kuch nahi badalta.

**Example.** Page `Pick the first song` se khulta hai. `Imli Ka Ped` par click: line aati hai, sirf wahi button marked. Phir `Dhaba 52`: `Now singing: Lassi & Ladaai (Dhaba 52). Next letter: I`, nishaan wahan.
