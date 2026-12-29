**`script.js` likho** taaki page reader ki light yaad rakhe.

Page par teen radio buttons **Day**, **Lamp**, **Night**, values `day`, `lamp`, `night`. Colours CSS me.

**Light chunne par:**

- `<html>` ko `data-theme` attribute me wahi value, jaise `data-theme="lamp"`.
- Wahi word `localStorage` me `reading-light` key par save. "Saved on this phone" panel saved text dikhata hai.

**Page khulne par:**

- Saved light lage: `<html>` ka `data-theme` **aur** radio button dono.
- Kuch saved na ho to `day`. Page kholne se kuch save nahi hota.

Studio preview me saved cheez page khulne tak. Submit sach me "Hall rules" link se lautta hai.

**Example.** Night chuna: `data-theme` `night`, panel `night`. Hall rules se lautne par bhi dark, Night chuna.
