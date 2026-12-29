**`script.js` likho** taaki page `FAMILIES` (`data.js`, fixed) dikhaye aur buttons mouse aur keyboard se chalein.

**List.** `#families` me har family ka `<li>`, zyada plates upar. Barabar ho to `FAMILIES` order. Usme:

- `<h2>` `Iyer family`, `<p>` `6 plates` ya `1 plate`.
- Teen buttons `−`, `+`, `Remove`, accessible names `One plate less for Iyer family`, `One plate more for Iyer family`, `Remove Iyer family`.

Plates 1 se 20: 1 par `−` `disabled`, 20 par `+`.

**Total.** `#total` `6 families, 36 plates`; ek par `1 family`, `1 plate`. Koi na ho to `No family on the list`.

**Focus.** Har press ke baad order, plates, total sahi, aur focus na khoye:

- `−`/`+` ke baad usi family ke usi button par, family khisak gayi ho tab bhi.
- Wo button `disabled` ho to usi family ke doosre par.
- `Remove` ke baad ab us jagah wali family ke `Remove` par, aakhri hati ho to nayi aakhri.
- Koi na bache to `#heading` par.

**Example.** Banerjee 4 plates ke saath chauthi. `+` ke baad 5 ke saath teesri, focus unke `+` par.
